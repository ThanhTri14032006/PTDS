import express from 'express';
import { HouseholdMemberModel } from '../models/HouseholdMember';
import { authMiddleware } from '../middleware/auth';

const router = express.Router();

// Apply auth middleware to all routes
router.use(authMiddleware);

// Get members by household ID
router.get('/household/:householdId', async (req, res) => {
  try {
    const householdId = parseInt(req.params.householdId);
    const members = await HouseholdMemberModel.findByHouseholdId(householdId);
    res.json(members);
  } catch (error) {
    console.error('Error fetching members:', error);
    res.status(500).json({ error: 'Có lỗi xảy ra khi tải dữ liệu' });
  }
});

// Create new member
router.post('/', async (req, res) => {
  try {
    const {
      householdId,
      name,
      cccd,
      relationship,
      gender,
      dateOfBirth,
      ethnicity,
      occupation,
      phoneNumber,
      permanentAddress,
      currentAddress,
      residenceStatus
    } = req.body;

    const memberId = await HouseholdMemberModel.create({
      household_id: householdId,
      name,
      cccd,
      relationship,
      is_head: relationship === 'Chủ hộ',
      gender,
      date_of_birth: new Date(dateOfBirth),
      ethnicity,
      occupation,
      phone_number: phoneNumber,
      permanent_address: permanentAddress,
      current_address: currentAddress,
      residence_status: residenceStatus
    });

    const member = await HouseholdMemberModel.findById(memberId);
    res.status(201).json(member);
  } catch (error) {
    console.error('Error creating member:', error);
    res.status(500).json({ error: 'Có lỗi xảy ra khi thêm thành viên' });
  }
});

// Update member
router.put('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const success = await HouseholdMemberModel.update(id, req.body);
    
    if (!success) {
      return res.status(404).json({ error: 'Không tìm thấy thành viên' });
    }

    const member = await HouseholdMemberModel.findById(id);
    res.json(member);
  } catch (error) {
    console.error('Error updating member:', error);
    res.status(500).json({ error: 'Có lỗi xảy ra khi cập nhật' });
  }
});

// Delete member
router.delete('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const success = await HouseholdMemberModel.delete(id);
    
    if (!success) {
      return res.status(404).json({ error: 'Không tìm thấy thành viên' });
    }

    res.json({ success: true, message: 'Đã xóa thành viên' });
  } catch (error) {
    console.error('Error deleting member:', error);
    res.status(500).json({ error: 'Có lỗi xảy ra khi xóa' });
  }
});

export default router;