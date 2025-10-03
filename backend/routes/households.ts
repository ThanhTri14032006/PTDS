import express from 'express';
import { HouseholdModel } from '../models/Household';
import { HouseholdMemberModel } from '../models/HouseholdMember';
import { authMiddleware } from '../middleware/auth';

const router = express.Router();

// Apply auth middleware to all routes
router.use(authMiddleware);

// Get all households with filters and pagination
router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page as string) || 0;
    const rowsPerPage = parseInt(req.query.rowsPerPage as string) || 20;
    const filters = {
      name: req.query.name as string,
      cccd: req.query.cccd as string,
      sbt: req.query.sbt as string,
      hamlet: req.query.hamlet as string,
      address: req.query.address as string
    };

    const result = await HouseholdModel.findAll(filters, page, rowsPerPage);
    res.json(result);
  } catch (error) {
    console.error('Error fetching households:', error);
    res.status(500).json({ error: 'Có lỗi xảy ra khi tải dữ liệu' });
  }
});

// Get household by ID with members
router.get('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const household = await HouseholdModel.findById(id);
    
    if (!household) {
      return res.status(404).json({ error: 'Không tìm thấy hộ nhân khẩu' });
    }

    const members = await HouseholdMemberModel.findByHouseholdId(id);
    res.json({ household: { ...household, members } });
  } catch (error) {
    console.error('Error fetching household:', error);
    res.status(500).json({ error: 'Có lỗi xảy ra khi tải dữ liệu' });
  }
});

// Create new household
router.post('/', async (req, res) => {
  try {
    const { residenceType, housingType, hamlet, headOfHousehold } = req.body;

    // Create household
    const householdId = await HouseholdModel.create({
      head_of_household_name: headOfHousehold.name,
      cccd: headOfHousehold.cccd,
      sbt: headOfHousehold.phoneNumber,
      address: headOfHousehold.currentAddress,
      hamlet,
      residence_type: residenceType,
      housing_type: housingType
    });

    // Create head of household as member
    await HouseholdMemberModel.create({
      household_id: householdId,
      name: headOfHousehold.name,
      cccd: headOfHousehold.cccd,
      relationship: headOfHousehold.relationship,
      is_head: true,
      gender: headOfHousehold.gender,
      date_of_birth: new Date(headOfHousehold.dateOfBirth),
      ethnicity: headOfHousehold.ethnicity,
      occupation: headOfHousehold.occupation,
      phone_number: headOfHousehold.phoneNumber,
      permanent_address: headOfHousehold.permanentAddress,
      current_address: headOfHousehold.currentAddress,
      residence_status: headOfHousehold.residenceStatus,
      residence_duration: headOfHousehold.residenceDuration
    });

    const household = await HouseholdModel.findById(householdId);
    res.status(201).json(household);
  } catch (error) {
    console.error('Error creating household:', error);
    res.status(500).json({ error: 'Có lỗi xảy ra khi tạo hộ nhân khẩu' });
  }
});

// Update household
router.put('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const success = await HouseholdModel.update(id, req.body);
    
    if (!success) {
      return res.status(404).json({ error: 'Không tìm thấy hộ nhân khẩu' });
    }

    const household = await HouseholdModel.findById(id);
    res.json(household);
  } catch (error) {
    console.error('Error updating household:', error);
    res.status(500).json({ error: 'Có lỗi xảy ra khi cập nhật' });
  }
});

// Delete household
router.delete('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const success = await HouseholdModel.delete(id);
    
    if (!success) {
      return res.status(404).json({ error: 'Không tìm thấy hộ nhân khẩu' });
    }

    res.json({ success: true, message: 'Đã xóa hộ nhân khẩu' });
  } catch (error) {
    console.error('Error deleting household:', error);
    res.status(500).json({ error: 'Có lỗi xảy ra khi xóa' });
  }
});

export default router;