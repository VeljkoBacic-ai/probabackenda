import express from 'express';
import bcrypt from 'bcrypt';
import db from '../db.js';
import { authenticateToken, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// Sve rute ispod zahtevaju autentifikaciju i admin ulogu
router.use(authenticateToken);
router.use(requireAdmin);

// Helper funkcija za logovanje aktivnosti
const logActivity = async (adminId, adminUsername, action, targetUserId = null, targetUsername = null, details = null) => {
  try {
    await db.runAsync(
      'INSERT INTO activity_logs (admin_id, admin_username, action, target_user_id, target_username, details) VALUES (?, ?, ?, ?, ?, ?)',
      [adminId, adminUsername, action, targetUserId, targetUsername, details]
    );
  } catch (error) {
    console.error('Error logging activity:', error);
  }
};

// Pregled svih korisnika (sa paginacijom i pretragom)
router.get('/users', async (req, res) => {
  try {
    const { page = 1, limit = 10, search = '', role = '' } = req.query;
    const offset = (page - 1) * limit;

    let query = 'SELECT id, username, email, role, created_at FROM users WHERE 1=1';
    let countQuery = 'SELECT COUNT(*) as count FROM users WHERE 1=1';
    const params = [];
    const countParams = [];

    if (search) {
      query += ' AND (username LIKE ? OR email LIKE ?)';
      countQuery += ' AND (username LIKE ? OR email LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
      countParams.push(`%${search}%`, `%${search}%`);
    }

    if (role) {
      query += ' AND role = ?';
      countQuery += ' AND role = ?';
      params.push(role);
      countParams.push(role);
    }

    query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), offset);

    const users = await db.allAsync(query, params);
    const totalResult = await db.getAsync(countQuery, countParams);

    res.json({
      users,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: totalResult.count,
        totalPages: Math.ceil(totalResult.count / limit)
      }
    });
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ error: 'Error fetching users' });
  }
});

// Pregled jednog korisnika
router.get('/users/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const user = await db.getAsync(
      'SELECT id, username, email, role, created_at FROM users WHERE id = ?',
      [id]
    );

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ user });
  } catch (error) {
    console.error('Error fetching user:', error);
    res.status(500).json({ error: 'Error fetching user' });
  }
});

// Promena uloge korisnika
router.patch('/users/:id/role', async (req, res) => {
  const { id } = req.params;
  const { role } = req.body;

  if (!['user', 'admin'].includes(role)) {
    return res.status(400).json({ error: 'Invalid role. Must be "user" or "admin"' });
  }

  try {
    const user = await db.getAsync('SELECT username FROM users WHERE id = ?', [id]);
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const result = await db.runAsync('UPDATE users SET role = ? WHERE id = ?', [role, id]);

    if (result.changes === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Log aktivnost
    await logActivity(
      req.user.id,
      req.user.username,
      'ROLE_CHANGE',
      id,
      user.username,
      `Changed role to ${role}`
    );

    res.json({ message: 'User role updated successfully' });
  } catch (error) {
    console.error('Error updating user role:', error);
    res.status(500).json({ error: 'Error updating user role' });
  }
});

// Brisanje korisnika
router.delete('/users/:id', async (req, res) => {
  const { id } = req.params;

  // Zabranjeno brisanje sopstvenog naloga
  if (parseInt(id) === req.user.id) {
    return res.status(400).json({ error: 'Cannot delete your own account' });
  }

  try {
    const user = await db.getAsync('SELECT username FROM users WHERE id = ?', [id]);
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const result = await db.runAsync('DELETE FROM users WHERE id = ?', [id]);

    if (result.changes === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Log aktivnost
    await logActivity(
      req.user.id,
      req.user.username,
      'DELETE_USER',
      id,
      user.username,
      'User deleted from system'
    );

    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    console.error('Error deleting user:', error);
    res.status(500).json({ error: 'Error deleting user' });
  }
});

// Statistika (broj korisnika, broj admina, itd.)
router.get('/stats', async (req, res) => {
  try {
    const totalUsers = await db.getAsync('SELECT COUNT(*) as count FROM users');
    const totalAdmins = await db.getAsync('SELECT COUNT(*) as count FROM users WHERE role = "admin"');
    const totalRegularUsers = await db.getAsync('SELECT COUNT(*) as count FROM users WHERE role = "user"');
    const totalEvents = await db.getAsync('SELECT COUNT(*) as count FROM events');
    const recentActivities = await db.allAsync(
      'SELECT * FROM activity_logs ORDER BY created_at DESC LIMIT 10'
    );

    res.json({
      stats: {
        totalUsers: totalUsers.count,
        totalAdmins: totalAdmins.count,
        totalRegularUsers: totalRegularUsers.count,
        totalEvents: totalEvents.count
      },
      recentActivities
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({ error: 'Error fetching statistics' });
  }
});

// Kreiranje novog korisnika od strane admina
router.post('/users', async (req, res) => {
  const { username, email, password, role } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  try {
    const existingUser = await db.getAsync(
      'SELECT * FROM users WHERE email = ? OR username = ?',
      [email, username]
    );

    if (existingUser) {
      return res.status(400).json({ error: 'User with this email or username already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const userRole = role === 'admin' ? 'admin' : 'user';

    await db.runAsync(
      'INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, ?)',
      [username, email, hashedPassword, userRole]
    );

    // Log aktivnost
    await logActivity(
      req.user.id,
      req.user.username,
      'CREATE_USER',
      null,
      username,
      `Created new ${userRole} account`
    );

    res.status(201).json({ message: 'User created successfully' });
  } catch (error) {
    console.error('Error creating user:', error);
    res.status(500).json({ error: 'Error creating user' });
  }
});

// Ažuriranje korisničkih podataka
router.patch('/users/:id', async (req, res) => {
  const { id } = req.params;
  const { username, email } = req.body;

  if (!username && !email) {
    return res.status(400).json({ error: 'At least one field (username or email) is required' });
  }

  try {
    const user = await db.getAsync('SELECT * FROM users WHERE id = ?', [id]);
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const updates = [];
    const params = [];

    if (username) {
      updates.push('username = ?');
      params.push(username);
    }

    if (email) {
      updates.push('email = ?');
      params.push(email);
    }

    params.push(id);

    await db.runAsync(
      `UPDATE users SET ${updates.join(', ')} WHERE id = ?`,
      params
    );

    // Log aktivnost
    await logActivity(
      req.user.id,
      req.user.username,
      'UPDATE_USER',
      id,
      user.username,
      `Updated user profile: ${JSON.stringify({ username, email })}`
    );

    res.json({ message: 'User updated successfully' });
  } catch (error) {
    console.error('Error updating user:', error);
    res.status(500).json({ error: 'Error updating user' });
  }
});

// Resetovanje šifre korisnika
router.post('/users/:id/reset-password', async (req, res) => {
  const { id } = req.params;
  const { newPassword } = req.body;

  if (!newPassword) {
    return res.status(400).json({ error: 'New password is required' });
  }

  try {
    const user = await db.getAsync('SELECT username FROM users WHERE id = ?', [id]);
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await db.runAsync('UPDATE users SET password = ? WHERE id = ?', [hashedPassword, id]);

    // Log aktivnost
    await logActivity(
      req.user.id,
      req.user.username,
      'RESET_PASSWORD',
      id,
      user.username,
      'Password reset by admin'
    );

    res.json({ message: 'Password reset successfully' });
  } catch (error) {
    console.error('Error resetting password:', error);
    res.status(500).json({ error: 'Error resetting password' });
  }
});

// Bulk brisanje korisnika
router.post('/users/bulk-delete', async (req, res) => {
  const { userIds } = req.body;

  if (!userIds || !Array.isArray(userIds) || userIds.length === 0) {
    return res.status(400).json({ error: 'User IDs array is required' });
  }

  // Proveri da admin ne briše sebe
  if (userIds.includes(req.user.id)) {
    return res.status(400).json({ error: 'Cannot delete your own account' });
  }

  try {
    const placeholders = userIds.map(() => '?').join(',');
    const users = await db.allAsync(
      `SELECT id, username FROM users WHERE id IN (${placeholders})`,
      userIds
    );

    await db.runAsync(
      `DELETE FROM users WHERE id IN (${placeholders})`,
      userIds
    );

    // Log aktivnost
    await logActivity(
      req.user.id,
      req.user.username,
      'BULK_DELETE',
      null,
      null,
      `Deleted ${users.length} users: ${users.map(u => u.username).join(', ')}`
    );

    res.json({ message: `${users.length} users deleted successfully` });
  } catch (error) {
    console.error('Error bulk deleting users:', error);
    res.status(500).json({ error: 'Error bulk deleting users' });
  }
});

// Export korisnika u CSV format
router.get('/users/export/csv', async (req, res) => {
  try {
    const users = await db.allAsync('SELECT id, username, email, role, created_at FROM users');

    let csv = 'ID,Username,Email,Role,Created At\n';
    users.forEach(user => {
      csv += `${user.id},${user.username},${user.email},${user.role},${user.created_at}\n`;
    });

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=users.csv');
    res.send(csv);

    // Log aktivnost
    await logActivity(
      req.user.id,
      req.user.username,
      'EXPORT_USERS',
      null,
      null,
      `Exported ${users.length} users to CSV`
    );
  } catch (error) {
    console.error('Error exporting users:', error);
    res.status(500).json({ error: 'Error exporting users' });
  }
});

// Pregled logova aktivnosti
router.get('/activity-logs', async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const offset = (page - 1) * limit;

    const logs = await db.allAsync(
      'SELECT * FROM activity_logs ORDER BY created_at DESC LIMIT ? OFFSET ?',
      [parseInt(limit), offset]
    );

    const totalResult = await db.getAsync('SELECT COUNT(*) as count FROM activity_logs');

    res.json({
      logs,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: totalResult.count,
        totalPages: Math.ceil(totalResult.count / limit)
      }
    });
  } catch (error) {
    console.error('Error fetching activity logs:', error);
    res.status(500).json({ error: 'Error fetching activity logs' });
  }
});

export default router;
