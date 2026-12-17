export interface AlumniMember {
  name: string;
  role?: string;
  department: string;
}

export interface AlumniBatch {
  year: string;
  label: string;
  members: AlumniMember[];
}

export const ALUMNI_BATCHES: AlumniBatch[] = [
  {
    year: '2026',
    label: 'Batch 2026',
    members: [
      { name: 'Sahil Kumar', role: 'SCO 2026', department: 'B.Tech CSE' },
      { name: 'Khushi Saumya', role: 'Joint-SCO 2026', department: 'B.Tech CSE' },
      { name: 'Pawan Raj Singh', role: 'Social Media Handler LinkedIn', department: 'B.Tech CSE' },
      { name: 'Mouli Sarkar', role: 'Social Media Handler Instagram', department: 'B.Tech IT' },
      { name: 'Supriyo Garai', role: 'Social Media Handler Facebook', department: 'B.Tech IT' },
      { name: 'Aditya Raj', department: 'B.Tech CSE' },
      { name: 'Aryan kumar', department: 'B.Tech CSE' },
      { name: 'Ashish Sinha', department: 'B.Tech CSE' },
      { name: 'Atul Kant Tiwari', department: 'B.Tech CSE' },
      { name: 'Ayush kumar', department: 'B.Tech CSE' },
      { name: 'Harsh Sharma', department: 'B.Tech CSE' },
      { name: 'Kumari Priyanshu', department: 'B.Tech CSE' },
      { name: 'Lovely Kumari', department: 'B.Tech CSE' },
      { name: 'MOOLA PRAVALESH', department: 'B.Tech IT' },
      { name: 'PRERNA SHREE', department: 'B.Tech IT' },
      { name: 'Richa', department: 'B.Tech CSE' },
      { name: 'Sanvi Kumari', department: 'B.Tech CSE' },
      { name: 'Sayan Barma', department: 'B.Tech CSE' },
      { name: 'Shubham Kumar', department: 'B.Tech CSE' },
      { name: 'Sounak Kundu', department: 'B.Tech CSE' },
      { name: 'SWAPNIL BHADANI', department: 'B.Tech IT' },
    ],
  },
  {
    year: '2025',
    label: 'Batch 2025',
    members: [
      { name: 'Harsh Thakur', role: 'SCO 2025', department: 'B.Tech IT' },
      { name: 'Aaisha Perveen', role: 'Joint SCO 2025', department: 'B.Tech CSE' },
      { name: 'Aishwarya Panja', role: 'Social Media Handler Instagram', department: 'B.Tech CSE' },
      { name: 'Amit Kumar Mondal', role: 'Social Media Handler Facebook', department: 'B.Tech CSE' },
      { name: 'Anish Jaiswal', role: 'Social Media Handler LinkedIn', department: 'B.Tech CSE' },
      { name: 'Anshu Raj', department: 'B.Tech CSE' },
      { name: 'Aparna Shukla', department: 'B.Tech CSE' },
      { name: 'Bijay Kumar Yadav', department: 'B.Tech CSE' },
      { name: 'Pratik raj', department: 'B.Tech IT' },
      { name: 'Ritik raja', department: 'B.Tech CSE' },
      { name: 'Sonu Kumar Ranjan', department: 'B.Tech CSE' },
      { name: 'Subhendu Singh', department: 'B.Tech IT' },
      { name: 'Tanya Singh', department: 'B.Tech CSE' },
      { name: 'Vats Kumar Sourav', department: 'B.Tech IT' },
    ],
  },
  {
    year: '2024',
    label: 'Batch 2024',
    members: [
      { name: 'Aman Kishore', department: 'B.Tech' },
      { name: 'Aman Raj', department: 'B.Tech' },
      { name: 'Aniruddha Pal', department: 'B.Tech' },
      { name: 'Anjali', department: 'B.Tech' },
      { name: 'Ankit Ghosal', department: 'B.Tech' },
      { name: 'Diwakar Kumar', department: 'B.Tech' },
      { name: 'Karan Kumar', department: 'B.Tech' },
      { name: 'Md Aamir Jawed', department: 'B.Tech' },
      { name: 'Md Hammad Ansari', department: 'B.Tech' },
      { name: 'Namrata Nimmi', department: 'B.Tech' },
      { name: 'Rishav Sinha', department: 'B.Tech' },
      { name: 'Rohit Kumar', department: 'B.Tech' },
      { name: 'Samir Kumar', department: 'B.Tech' },
      { name: 'Shivam Kumar', department: 'B.Tech' },
      { name: 'Shreya Singh', department: 'B.Tech' },
      { name: 'Soham Chakrabortty', department: 'B.Tech' },
      { name: 'Souvik Shit', department: 'B.Tech' },
      { name: 'Sumit Kumar', department: 'B.Tech' },
      { name: 'Tilak Dhari Das', department: 'B.Tech' },
    ],
  },
  {
    year: '2023',
    label: 'Batch 2023',
    members: [
      { name: 'Abhay Anand', department: 'B.Tech' },
      { name: 'Pranav Ranjan', department: 'B.Tech' },
      { name: 'Pratik Raj', department: 'B.Tech' },
      { name: 'Sayan Mishra', department: 'B.Tech' },
      { name: 'Shalini Sahay', department: 'B.Tech' },
      { name: 'Devesh Tiwary', department: 'B.Tech' },
      { name: 'Saloni Sahay', department: 'B.Tech' },
      { name: 'Suhashi Suman Shukla', department: 'B.Tech' },
      { name: 'Adarsh Raj', department: 'B.Tech' },
      { name: 'Aman Kant Jha', department: 'B.Tech' },
      { name: 'Roma kumari', department: 'B.Tech' },
      { name: 'Vatsal Vinit', role: 'Co-Founder, CyberCell', department: 'B.Tech' },
      { name: 'Ashutosh Kumar', department: 'B.Tech' },
      { name: 'Suman Chaurasiya', department: 'B.Tech' },
    ],
  },
  {
    year: '2022',
    label: 'Batch 2022',
    members: [
      { name: 'Hrithik Kumar', role: 'Founder, CyberCell', department: 'B.Tech' },
      { name: 'Debangan Roy', department: 'B.Tech' },
      { name: 'Aftab Mustafa', department: 'B.Tech' },
      { name: 'Aniket Jha', department: 'B.Tech' },
      { name: 'Mani Kumar', department: 'B.Tech' },
      { name: 'Nisha Dan', department: 'B.Tech' },
      { name: 'Nayana Singh', department: 'B.Tech' },
      { name: 'Aditya Prakash', department: 'B.Tech' },
      { name: 'Kingshuk Nath', department: 'B.Tech' },
    ],
  },
];
