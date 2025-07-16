import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router';
import toast from 'react-hot-toast';
import { useQueryClient } from '@tanstack/react-query';
import {
  Card,
  CardBody,
  Typography,
  Input,
  Textarea,
  Button,
} from '@material-tailwind/react';

const ApplyTrainerForm = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState({
    specialization: '',
    experience: '',
    certifications: '',
    bio: '',
    availableDays: [],
    availableTimes: '',
    salaryExpectation: '',
  });

  const daysOfWeek = [
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
    'Sunday',
  ];

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleDayChange = day => {
    setFormData(prev => {
      const newDays = prev.availableDays.includes(day)
        ? prev.availableDays.filter(d => d !== day)
        : [...prev.availableDays, day];
      return { ...prev, availableDays: newDays };
    });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('jwtToken');
      if (!token) throw new Error('No token found');
      const response = await axios.post(
        'https://fitforge-sage.vercel.app/apply-trainer',
        formData,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      console.log('Application submission response:', response.data); // Debug log
      toast.success('Application submitted successfully!');
      queryClient.invalidateQueries(['activityLog']);
      navigate('/dashboard/member/activity-log');
    } catch (error) {
      console.error('Submit application error:', error);
      toast.error('Failed to submit application: ' + error.message);
    }
  };

  return (
    <Card className="min-h-screen bg-white shadow-lg rounded-lg">
      <CardBody className="p-6">
        <Typography
          variant="h4"
          className="font-[Mulish] text-gray-800 mb-6 text-center"
        >
          Apply to Become a Trainer
        </Typography>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Specialization */}
          <div>
            <Typography className="text-gray-700 font-[Raleway] mb-2">
              Specialization
            </Typography>
            <Input
              type="text"
              name="specialization"
              value={formData.specialization}
              onChange={handleChange}
              placeholder="e.g., Yoga, Weight Training, Nutrition"
              required
              className="focus:ring-2 focus:ring-blue-500"
            />
          </div>
          {/* Experience */}
          <div>
            <Typography className="text-gray-700 font-[Raleway] mb-2">
              Years of Experience
            </Typography>
            <Input
              type="number"
              name="experience"
              value={formData.experience}
              onChange={handleChange}
              min="0"
              required
              className="focus:ring-2 focus:ring-blue-500"
            />
          </div>
          {/* Certifications */}
          <div>
            <Typography className="text-gray-700 font-[Raleway] mb-2">
              Certifications (Separate with commas)
            </Typography>
            <Textarea
              name="certifications"
              value={formData.certifications}
              onChange={handleChange}
              rows={3}
              placeholder="e.g., ACE Certified Personal Trainer, NASM Nutrition Coach"
              required
              className="focus:ring-2 focus:ring-blue-500"
            />
          </div>
          {/* Bio */}
          <div>
            <Typography className="text-gray-700 font-[Raleway] mb-2">
              Professional Bio
            </Typography>
            <Textarea
              name="bio"
              value={formData.bio}
              onChange={handleChange}
              rows={4}
              placeholder="Tell us about your training philosophy and approach..."
              required
              className="focus:ring-2 focus:ring-blue-500"
            />
          </div>
          {/* Available Days */}
          <div>
            <Typography className="text-gray-700 font-[Raleway] mb-2">
              Available Days
            </Typography>
            <div className="flex flex-wrap gap-3">
              {daysOfWeek.map(day => (
                <Button
                  key={day}
                  type="button"
                  onClick={() => handleDayChange(day)}
                  className={`px-4 py-2 rounded-full ${
                    formData.availableDays.includes(day)
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                  }`}
                >
                  {day}
                </Button>
              ))}
            </div>
          </div>
          {/* Available Times */}
          <div>
            <Typography className="text-gray-700 font-[Raleway] mb-2">
              Available Time Range
            </Typography>
            <Input
              type="text"
              name="availableTimes"
              value={formData.availableTimes}
              onChange={handleChange}
              placeholder="e.g., 9:00 AM - 6:00 PM"
              required
              className="focus:ring-2 focus:ring-blue-500"
            />
          </div>
          {/* Salary Expectation */}
          <div>
            <Typography className="text-gray-700 font-[Raleway] mb-2">
              Monthly Salary Expectation ($)
            </Typography>
            <Input
              type="number"
              name="salaryExpectation"
              value={formData.salaryExpectation}
              onChange={handleChange}
              min="0"
              step="100"
              required
              className="focus:ring-2 focus:ring-blue-500"
            />
          </div>
          {/* Submit Button */}
          <div className="text-center">
            <Button
              type="submit"
              className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white font-[Mulish]"
            >
              Submit Application
            </Button>
          </div>
        </form>
      </CardBody>
    </Card>
  );
};

export default ApplyTrainerForm;
