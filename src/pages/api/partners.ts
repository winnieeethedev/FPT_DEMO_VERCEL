import { NextApiRequest, NextApiResponse } from 'next';

interface Partner {
  image: string;
  link: string;
  alt?: string;
}

// Mock partners data - in a real application, this would come from a database or CMS
const partnersData: Partner[] = [
  {
    image: '/images/partners/axa-logo.svg',
    link: 'https://www.axa.com',
    alt: 'AXA Insurance',
  },
  {
    image: '/images/partners/lilly-logo.svg',
    link: 'https://www.lilly.com',
    alt: 'Eli Lilly and Company',
  },
  {
    image: '/images/partners/marie-france-logo.svg',
    link: 'https://www.mariefrance.com',
    alt: 'Marie France',
  },
  {
    image: '/images/partners/core-logo.svg',
    link: 'https://www.core.com',
    alt: 'CORE',
  },
  {
    image: '/images/partners/st-lukes-logo.svg',
    link: 'https://www.stlukes.com',
    alt: "St. Luke's Medical Center",
  },
];

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  // Only allow GET requests
  if (req.method !== 'GET') {
    res.setHeader('Allow', ['GET']);
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    // Simulate some processing time
    setTimeout(() => {
      // Return the partners data
      res.status(200).json({
        success: true,
        data: partnersData,
        count: partnersData.length,
      });
    }, 100);
  } catch (error) {
    console.error('Error fetching partners data:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
}
