import { Request, Response, NextFunction } from 'express';
import { body, validationResult } from 'express-validator';

export const handleValidationErrors = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      error: 'Validation failed',
      details: errors.array()
    });
  }
  next();
};

// User validation rules
export const validateUserRegistration = [
  body('name').trim().isLength({ min: 2, max: 50 }).withMessage('Name must be between 2 and 50 characters'),
  body('email').isEmail().normalizeEmail().withMessage('Please provide a valid email'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
  body('phone').optional().isMobilePhone('any').withMessage('Please provide a valid phone number'),
];

export const validateUserLogin = [
  body('email').isEmail().normalizeEmail().withMessage('Please provide a valid email'),
  body('password').notEmpty().withMessage('Password is required'),
];

// Vehicle validation rules
export const validateVehicle = [
  body('name').trim().isLength({ min: 2, max: 100 }).withMessage('Vehicle name must be between 2 and 100 characters'),
  body('brand').trim().isLength({ min: 2, max: 50 }).withMessage('Brand must be between 2 and 50 characters'),
  body('model').trim().isLength({ min: 1, max: 50 }).withMessage('Model must be between 1 and 50 characters'),
  body('category').isIn(['bike', 'scooter', 'ev']).withMessage('Category must be bike, scooter, or ev'),
  body('price').isNumeric().isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('year').isInt({ min: 1900, max: new Date().getFullYear() + 1 }).withMessage('Please provide a valid year'),
];

// Test ride validation rules
export const validateTestRide = [
  body('vehicleId').isMongoId().withMessage('Please provide a valid vehicle ID'),
  body('preferredDate').isISO8601().withMessage('Please provide a valid date'),
  body('preferredTime').matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/).withMessage('Please provide a valid time in HH:MM format'),
  body('dealerId').optional().isMongoId().withMessage('Please provide a valid dealer ID'),
];