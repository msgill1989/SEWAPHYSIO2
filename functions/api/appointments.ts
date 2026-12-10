interface AppointmentRequestBody {
  name?: string;
  email?: string;
  phone?: string;
  department?: string;
  preferredGender?: string;
  preferredDate?: string;
  preferredTime?: string;
  notes?: string;
}

const VALID_DEPARTMENTS = new Set([
  'Physiotherapy',
  'Chiropractic',
  'Acupuncture',
  'Dietitian',
  'Massage Therapy',
]);

export const onRequestPost = async ({
  request,
}: {
  request: Request;
}): Promise<Response> => {
  let body: AppointmentRequestBody = {};
  try {
    body = (await request.json()) as AppointmentRequestBody;
  } catch {
    return Response.json(
      { error: 'Invalid JSON request payload.' },
      { status: 400 }
    );
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
  const department =
    typeof body.department === 'string' ? body.department.trim() : '';
  const preferredDate =
    typeof body.preferredDate === 'string' ? body.preferredDate.trim() : '';
  const preferredTime =
    typeof body.preferredTime === 'string' ? body.preferredTime.trim() : '';

  if (name.length < 2) {
    return Response.json(
      { error: 'Please enter your full name.' },
      { status: 400 }
    );
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return Response.json(
      { error: 'Please enter a valid email address.' },
      { status: 400 }
    );
  }

  const digits = phone.replace(/\D/g, '');
  if (digits.length < 10) {
    return Response.json(
      { error: 'Please enter a valid 10-digit phone number.' },
      { status: 400 }
    );
  }

  if (!VALID_DEPARTMENTS.has(department)) {
    return Response.json(
      { error: 'Please select a clinic department.' },
      { status: 400 }
    );
  }

  if (!preferredDate || !preferredTime) {
    return Response.json(
      { error: 'Please select a preferred date and time window.' },
      { status: 400 }
    );
  }

  const referenceCode = `SEWA-${Date.now().toString(36).toUpperCase().slice(-6)}`;

  return Response.json(
    {
      received: true,
      referenceCode,
      message:
        'Your appointment request has been received. A clinic coordinator will contact you by phone or email to confirm your scheduled time.',
      requestSummary: {
        department,
        preferredDate,
        preferredTime,
      },
    },
    { status: 201 }
  );
};
