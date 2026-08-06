import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { TextField, MenuItem, Button, Paper, Typography, Alert } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { useTranslation } from 'react-i18next';
import type { ContactFormData } from '@/types';

const DEPARTMENTS = [
  'Global Ocean & Air Freight Charter Desk',
  'Express Courier & EV Last-Mile Fleet',
  'Customs Clearance & Regulatory Compliance',
  'Cold-Chain Pharmaceutical Logistics',
  'Enterprise API & Telematics Integration',
];

const validationSchema = Yup.object({
  fullName: Yup.string().required('Full name is required'),
  email: Yup.string().email('Invalid email').required('Email is required'),
  phone: Yup.string(),
  department: Yup.string().required('Select department'),
  subject: Yup.string().required('Subject required'),
  message: Yup.string().required('Message required'),
});

export const ContactForm: React.FC = () => {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const [submitted, setSubmitted] = useState(false);

  const prefilledQuote = searchParams.get('quoteId');
  const prefilledHub = searchParams.get('hub');

  const initialSubject = prefilledQuote
    ? `Booking Inquiry for Quote #${prefilledQuote}`
    : prefilledHub
    ? `Terminal Gate Inquiry for ${prefilledHub}`
    : '';

  const formik = useFormik<ContactFormData>({
    initialValues: {
      fullName: '',
      email: '',
      phone: '',
      department: DEPARTMENTS[0],
      subject: initialSubject,
      message: prefilledQuote ? `I would like to confirm booking for Quote Reference ID: ${prefilledQuote}.` : '',
    },
    validationSchema,
    onSubmit: (values, { resetForm }) => {
      console.log('Submitted contact form:', values);
      setSubmitted(true);
      resetForm();
      setTimeout(() => setSubmitted(false), 6000);
    },
  });

  return (
    <Paper className="p-6 md:p-8 rounded-2xl border border-slate-800 glass-panel">
      <Typography variant="h3" className="font-editorial text-2xl font-bold text-white mb-2">
        {t('contact.title')}
      </Typography>
      <p className="text-slate-300 text-sm mb-6">
        {t('contact.subtitle')}
      </p>

      {submitted ? (
        <Alert icon={<CheckCircleIcon fontSize="inherit" />} severity="success" sx={{ mb: 4 }}>
          {t('contact.success')}
        </Alert>
      ) : (
        <form onSubmit={formik.handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <TextField
              fullWidth
              id="fullName"
              name="fullName"
              label={t('contact.fullName')}
              value={formik.values.fullName}
              onChange={formik.handleChange}
              error={formik.touched.fullName && Boolean(formik.errors.fullName)}
              helperText={formik.touched.fullName && formik.errors.fullName}
            />

            <TextField
              fullWidth
              id="email"
              name="email"
              label={t('contact.email')}
              value={formik.values.email}
              onChange={formik.handleChange}
              error={formik.touched.email && Boolean(formik.errors.email)}
              helperText={formik.touched.email && formik.errors.email}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <TextField
              fullWidth
              id="phone"
              name="phone"
              label={t('contact.phone')}
              value={formik.values.phone}
              onChange={formik.handleChange}
            />

            <TextField
              select
              fullWidth
              id="department"
              name="department"
              label={t('contact.department')}
              value={formik.values.department}
              onChange={formik.handleChange}
            >
              {DEPARTMENTS.map((dept) => (
                <MenuItem key={dept} value={dept}>
                  {dept}
                </MenuItem>
              ))}
            </TextField>
          </div>

          <TextField
            fullWidth
            id="subject"
            name="subject"
            label={t('contact.subject')}
            value={formik.values.subject}
            onChange={formik.handleChange}
            error={formik.touched.subject && Boolean(formik.errors.subject)}
            helperText={formik.touched.subject && formik.errors.subject}
          />

          <TextField
            fullWidth
            multiline
            rows={4}
            id="message"
            name="message"
            label={t('contact.message')}
            value={formik.values.message}
            onChange={formik.handleChange}
            error={formik.touched.message && Boolean(formik.errors.message)}
            helperText={formik.touched.message && formik.errors.message}
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            size="large"
            endIcon={<SendIcon />}
            sx={{
              backgroundColor: '#C85A32',
              py: 1.5,
              fontWeight: 700,
              fontSize: '1rem',
              '&:hover': { backgroundColor: '#B54D27' },
            }}
          >
            {t('contact.submitButton')}
          </Button>
        </form>
      )}
    </Paper>
  );
};
