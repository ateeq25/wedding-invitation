
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({
      success: false,
      message: 'Method not allowed.',
    });
  }

  try {
    const { name, attendance, guests, message, submissionId } = req.body;

    if (
      !name?.trim() ||
      !submissionId ||
      !['Yes', 'No'].includes(attendance)
    ) {
      return res.status(400).json({
        success: false,
        message: 'Invalid RSVP details.',
      });
    }

    if (
      !Number.isInteger(guests) ||
      guests < 0 ||
      (attendance === 'Yes' && guests < 1) ||
      (attendance === 'No' && guests !== 0)
    ) {
      return res.status(400).json({
        success: false,
        message: 'Invalid guest count.',
      });
    }

    const endpoint = process.env.GOOGLE_SCRIPT_URL;

    if (!endpoint) {
      throw new Error('Google Script URL is not configured.');
    }

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=UTF-8',
      },
      body: JSON.stringify({
        name: name.trim(),
        attendance,
        guests,
        message: String(message || '').trim(),
        submissionId,
      }),
      redirect: 'follow',
    });

    if (!response.ok) {
      throw new Error('Google Sheets request failed.');
    }

    const result = await response.json();

    if (!result.success) {
      throw new Error(result.message || 'Unable to save RSVP.');
    }

    return res.status(200).json({
      success: true,
      duplicate: Boolean(result.duplicate),
      message: result.message,
    });

  } catch (error) {
    console.error('RSVP API error:', error);

    return res.status(500).json({
      success: false,
      message: 'Unable to save your RSVP. Please try again.',
    });
  }
}
