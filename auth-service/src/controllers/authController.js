const authService = require('../services/authService');
const { validateEmail, validatePassword } = require('../utils/validators');

class AuthController {
  async register(req, res, next) {
    try {
      const { email, password, first_name, last_name } = req.body;

      if (!email || !validateEmail(email)) {
        return res.status(400).json({ error: 'Valid email is required' });
      }
      if (!password || !validatePassword(password)) {
        return res.status(400).json({ error: 'Password must be at least 6 characters' });
      }
      if (!first_name || !first_name.trim()) {
        return res.status(400).json({ error: 'First name is required' });
      }
      if (!last_name || !last_name.trim()) {
        return res.status(400).json({ error: 'Last name is required' });
      }

      const result = await authService.register({ email, password, first_name: first_name.trim(), last_name: last_name.trim() });
      res.status(201).json({ user: result.user, token: result.token });
    } catch (err) {
      next(err);
    }
  }

  async login(req, res, next) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required' });
      }

      const result = await authService.login({ email, password });
      res.status(200).json({ user: result.user, token: result.token });
    } catch (err) {
      next(err);
    }
  }

  async getProfile(req, res, next) {
    try {
      const user = await authService.getProfile(req.user.id);
      res.status(200).json({ user });
    } catch (err) {
      next(err);
    }
  }

  async updateProfile(req, res, next) {
    try {
      const { first_name, last_name, email } = req.body;

      if (email && !validateEmail(email)) {
        return res.status(400).json({ error: 'Valid email is required' });
      }

      const user = await authService.updateProfile(req.user.id, { first_name, last_name, email });
      res.status(200).json({ user });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new AuthController();
