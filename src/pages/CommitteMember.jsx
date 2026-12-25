import React, { useState } from "react";

const committeeData = [
  {
    "title": "Chief Patron(s)",
    "members": [
      "Dr. Jagdish Gulati, Pro Chancellor, United University, Prayagraj, Uttar Pradesh, India"
    ]
  },
  {
    "title": "Patron(s)",
    "members": [
      "Prof. A.M. Agarwal, Vice Chancellor, Prayagraj, U.P., India"
    ]
  },
  {
    "title": "General Chair(s)",
    "members": [
      "Prof. (Dr.) Siddhartha Bhattacharya, VSBTU, Ostrava, Czech Republic AUC, Zagreb, Croatia",
      "Prof. (Dr.) Jyoti Sekhar Banerjee, Bengal Institute of Technology, Kolkata, India",
      "Dr. Chetan Vyas, Dean, United University, Prayagraj, India"
    ]
  },
  {
    "title": "Program Chair",
    "members": [
      "Dr. Prashant Shukla, HoD (Faculty of Engg. and Technology), United University, Prayagraj, India",
      "Dr. Sanjeev Kumar, United University, Prayagraj, India"
    ]
  },
  {
    "title": "Technical Chairs",
    "members": [
      "Dr. Manoj Kumar Pal, United University, Prayagraj, India",
      "Dr. Ashutosh Kumar Tripathi, United University, Prayagraj, India",
      "Dr. Mukesh Kumar,United University, Prayagraj, India"
    ]
  },
  {
    "title": "Editorial Chair",
    "members": [
      "Prof. (Dr.) Siddhartha Bhattacharya, VSBTU, Ostrava, Czech Republic AUC, Zagreb, Croatia",
      "Prof. (Dr.) Jyoti Sekhar Banerjee, Bengal Institute of Technology, Kolkata, India",
      "Dr. Prashant Shukla,HoD (Faculty of Engg. and Technology), United University, Prayagraj, India",
      "Dr. Sanjeev Kumar, United University, Prayagraj, India",
      "Dr. Manoj Kumar Pal, United University, Prayagraj, India"
    ]
  },
  {
    "title": "Publicity Chair",
    "members": [
      "Dr. Tulika Narang, United University, Prayagraj, India",
      "Mr. Naveen Kumar Gupta, United University, Prayagraj, India"
    ]
  },
  {
    "title": "Publicity Co-Chairs",
    "members": [
      "Mr. Umakant Singh, United University, Prayagraj, India",
      "Mr. Saurabh Srivastava, United University, Prayagraj, India",
      "Mr. Manish Shukla, United University, Prayagraj, India"
    ]
  },
  {
    "title": "Finance Chair",
    "members": [
      "Mrs. Archana Tandon, United University, Prayagraj, India",
      "Mr. Gaurav Dwivedi, United University, Prayagraj, India"
    ]
  },
  {
    "title": "Sponsorship Chair",
    "members": [
      "Dr. Sweta Singh, United University, Prayagraj, India",
      "Mr. Vinay Tiwari, United University, Prayagraj, India"
    ]
  },
  {
    "title": "Local Organizing Chair",
    "members": [
      "Mr. Rahul Vyas, United University, Prayagraj, India",
      "Mr. Praven Kumar Srivastva, United University, Prayagraj, India"
    ]
  },
  {
    "title": "Local Organizing Co-Chairs",
    "members": [
      "Mr. Biju Natesan, United University, Prayagraj, India",
      "Mr. Anurag Tripathi, United University, Prayagraj, India",
      "Mrs. Vibha Tripathi, United University, Prayagraj, India"
    ]
  },
  {
    "title": "Conference Secretaries",
    "members": [
      "Ms. Priyanka, United University, Prayagraj, India",
      "Ms. Kumkum Dwivedi, United University, Prayagraj, India",
      "Mr. Abhay Singh, United University, Prayagraj, India"
    ]
  }
];

const advisoryMembers = [
  {
    "name": "Prof. Sankar K. Pal",
    "affiliation": "Indian Statistical Institute, Kolkata, India"
  },
  {
    "name": "Prof. Nikhil Ranjan Pal",
    "affiliation": "Indian Statistical Institute, Kolkata, India"
  },
  {
    "name": "Prof. Ujjwal Maulik",
    "affiliation": "Jadavpur University, India"
  },
  {
    "name": "Prof. Anupam Basu",
    "affiliation": "Indian Institute of Technology Kharagpur, India"
  },
  {
    "name": "Prof. Amit Konar",
    "affiliation": "Jadavpur University, India"
  },
  {
    "name": "Prof. Bidyut Baran Chaudhuri",
    "affiliation": "Indian Statistical Institute, Kolkata, India"
  },
  {
    "name": "Prof. Sushmita Mitra",
    "affiliation": "Indian Statistical Institute, Kolkata, India"
  },
  {
    "name": "Prof. Bijaya Ketan Panigrahi",
    "affiliation": "Indian Institute of Technology Delhi, India"
  },
  {
    "name": "Prof. Ponnuthurai Nagaratnam",
    "affiliation": "Nanyang Technological University, Singapore"
  },
  {
    "name": "Prof. Elizabeth C. Behrman",
    "affiliation": "Wichita State University, USA"
  },
  {
    "name": "Prof. Rajkumar Buyya",
    "affiliation": "The University of Melbourne, Australia"
  },
  {
    "name": "Prof. Saman K. Halgamuge",
    "affiliation": "The University of Melbourne, Australia"
  },
  {
    "name": "Prof. Aboul Ella Hassanien",
    "affiliation": "Cairo University, Egypt"
  },
  {
    "name": "Prof. Mario Koeppen",
    "affiliation": "Kyushu Institute of Technology, Japan"
  },
  {
    "name": "Prof. Rudolf Kruse",
    "affiliation": "Otto-von-Guericke University Magdeburg, Germany"
  },
  {
    "name": "Prof. Janusz Kacpryzk",
    "affiliation": "Polish Academy of Sciences, Poland"
  },
  {
    "name": "Prof. Bhabani P. Sinha",
    "affiliation": "Indian Statistical Institute, Kolkata, India"
  },
  {
    "name": "Prof. Malay Kumar Kundu",
    "affiliation": "Indian Statistical Institute, Kolkata, India"
  },
  {
    "name": "Prof. Vincenzo Piuri",
    "affiliation": "University of Milan, Italy"
  },
  {
    "name": "Prof. Bhargab B. Bhattacharya",
    "affiliation": "Indian Statistical Institute, India"
  },
  {
    "name": "Prof. Wei-Chang Yeh",
    "affiliation": "National Tsing Hua University (NTHU), Taiwan"
  },
  {
    "name": "Prof. Punam Kumar Saha",
    "affiliation": "University of Iowa, USA"
  },
  {
    "name": "Pawan Lingras",
    "affiliation": "Saint Mary’s University, Halifax, Nova Scotia, Canada"
  },
  {
    "name": "Prof. Sukumar Nandy",
    "affiliation": "Indian Institute of Technology Guwahati, India"
  },
  {
    "name": "Prof. L. M. Patnaik",
    "affiliation": "Indian Institute of Science, Bangalore, India"
  },
  {
    "name": "Prof. K. V. S. Hari",
    "affiliation": "IISc Bangalore, India"
  }
];

const tpcMembers = [
  {
    "name": "Prof. Ajit P. Annachhatre",
    "affiliation": "Asian Institute of Technology, Bangkok Thailand."
  },
  {
    "name": "Prof. Nitin Kumar Tripathi",
    "affiliation": "Asian Institute of Technology, Bangkok Thailand."
  },
  {
    "name": "Dr. Nguyen Thanh Binh",
    "affiliation": "Ho Chi Minh City University of Technology, Vietnam"
  },
  {
    "name": "Badlishah Ahmad",
    "affiliation": "Universiti Malaysia Perlis, Malysia"
  },
  {
    "name": "Alessio Botta",
    "affiliation": "University of Napoli Federico II, Italy"
  },
  {
    "name": "Arti Ranjan",
    "affiliation": "Niels Brock Copenhagen Business College, Denmark"
  },
  {
    "name": "Dr. Idongesit Williams",
    "affiliation": "Niels Brock Copenhagen Business College, Denmark"
  },
  {
    "name": "Miguel Camelo",
    "affiliation": "University of Girona, Spain"
  },
  {
    "name": "Youcef Brik",
    "affiliation": "USTHB, Algeria"
  },
  {
    "name": "Chi Cheng Huazhong",
    "affiliation": "University of Science and Technology, China"
  },
  {
    "name": "Roshan Chhetri",
    "affiliation": "College of Science and Technology Royal University of Bhutan, Bhutan"
  },
  {
    "name": "Konstantin Glasman",
    "affiliation": "St. Petersburg State University of Film and Television, Russia"
  },
  {
    "name": "Quansheng Guan",
    "affiliation": "South China University of Technology, China"
  },
  {
    "name": "Byeong-jun",
    "affiliation": "Korea University, South Korea"
  },
  {
    "name": "Lydia Chen",
    "affiliation": "IBM Zurich Research Laboratory, Switzerland"
  },
  {
    "name": "Zhen Chen",
    "affiliation": "Tsinghua University, China"
  },
  {
    "name": "Mohammad Hassan",
    "affiliation": "King Saud University, Saudi Arabia"
  },
  {
    "name": "Horst Hellbruck",
    "affiliation": "University of Applied Sciences Lubeck, Germany"
  },
  {
    "name": "Angelo Genovese",
    "affiliation": "Universita degli Studi di Milano, Italy"
  },
  {
    "name": "Ehab Hussein",
    "affiliation": "University of Babylon, Iraq"
  },
  {
    "name": "Konstantinos Katsaros",
    "affiliation": "University College London, England"
  },
  {
    "name": "Shady Khalifa",
    "affiliation": "Queen's University, Northern Ireland"
  },
  {
    "name": "Hing Keung Lau",
    "affiliation": "The Open University of Hong Kong, Hong Kong"
  },
  {
    "name": "Mangui Liang",
    "affiliation": "Beijing Jiaotong University, China"
  },
  {
    "name": "Vincent Luk",
    "affiliation": "The Government of Hong Kong SAR, Hong Kong"
  },
  {
    "name": "Badlishah Ahmad",
    "affiliation": "Universiti Malaysia Perlis, Malysia"
  },
  {
    "name": "Alessio Botta",
    "affiliation": "University of Napoli Federico II, Italy"
  },
  {
    "name": "Miguel Camelo",
    "affiliation": "University of Girona, Spain"
  },
  {
    "name": "Youcef Brik",
    "affiliation": "USTHB, Algeria"
  },
  {
    "name": "Chi Cheng Huazhong",
    "affiliation": "University of Science and Technology, China"
  },
  {
    "name": "Dr. Francisca Nonyelum Ogwueleka",
    "affiliation": "University of Abuja, Nigeria"
  },
  {
    "name": "Prof. OLUMIDE OWOLABI",
    "affiliation": "University of Abuja, Nigeria"
  },
  {
    "name": "Dr. Radha Raman Chandan",
    "affiliation": "School of Management Sciences(SMS), Varanasi, India"
  },
  {
    "name": "Dr. Abdul Aleem",
    "affiliation": "Galgotias University"
  },
  {
    "name": "Dr. Ashutosh Gupta",
    "affiliation": "Uttar Pradesh Rajarshi Tandon Open University (UPRTOU), Prayagraj (Allahabad), India"
  },
  {
    "name": "Prof A.K.Singh",
    "affiliation": "MNNIT Allahabad"
  },
  {
    "name": "Dr. Ashish Kumar Mishra",
    "affiliation": "REC, Pratapgarh"
  },
  {
    "name": "Prof. Alok Singh Kushwaha",
    "affiliation": "Guru Ghasidas Vishwavidyalaya, Bilaspur"
  },
  {
    "name": "Dr. Anand Kumar",
    "affiliation": "Jagadguru Rambhadracharya Divyang State University"
  },
  {
    "name": "Dr. Anand Singh Jalal",
    "affiliation": "DEVI AHILYA VISHWAVIDYALAYA, INDORE"
  },
  {
    "name": "Dr. Anjali Gautam",
    "affiliation": "IIIT Allahabad"
  },
  {
    "name": "Prof. Anoj Kumar",
    "affiliation": "MNNIT Allahabad"
  },
  {
    "name": "Dr. Anshul Verma",
    "affiliation": "Banaras Hindu University, Varanasi"
  },
  {
    "name": "Dr. Anurag Sewak",
    "affiliation": "Rec Sonbhadra"
  },
  {
    "name": "Dr. Arati Kushwaha",
    "affiliation": "University of Allahabad"
  },
  {
    "name": "Dr. Ashish Ranjan Mishra",
    "affiliation": "Rec Sonbhadra"
  },
  {
    "name": "Dr. Ashish Kumar Sahu",
    "affiliation": "MANIT Bhopal"
  },
  {
    "name": "Dr. Ashutosh Kumar Singh",
    "affiliation": "University of Allahabad"
  },
  {
    "name": "Dr. Nguyen Thanh Binh",
    "affiliation": "Ho Chi Minh City University of Technology, Vietnam"
  },
  {
    "name": "Dr. Bireshwar Dass Mazumdar",
    "affiliation": "Bennett University , India"
  },
  {
    "name": "Dr. Manoj Kumar",
    "affiliation": "Guru Ghasidas Vishwavidyalaya, Bilaspur"
  },
  {
    "name": "Dr. Chandrakant Kumar Singh",
    "affiliation": "Uttar Pradesh Rajarshi Tandon Open University (UPRTOU), Prayagraj (Allahabad), India"
  },
  {
    "name": "Dr. Dinesh Singh",
    "affiliation": "MNNIT Allahabad"
  },
  {
    "name": "Lieutenant (Dr.) Divya Kumar",
    "affiliation": "MNNIT Allahabad"
  },
  {
    "name": "Prof. D.K.Yadav",
    "affiliation": "MNNIT Allahabad"
  },
  {
    "name": "Prof. D.S. Kushwaha",
    "affiliation": "MNNIT Allahabad"
  },
  {
    "name": "Dr. Dushyant Kumar Singh",
    "affiliation": "MNNIT Allahabad"
  },
  {
    "name": "Prof. M.M.Gore",
    "affiliation": "MNNIT Allahabad"
  },
  {
    "name": "Dr Naveen Kumar Gupta",
    "affiliation": "DR B R AMBEDKAR NATIONAL INSTITUTE OF TECHNOLOGY JALANDHAR, PUNJAB (INDIA)"
  },
  {
    "name": "Dr. H. M. Singh",
    "affiliation": "SHUATS, Prayagraj, Uttar Pradesh, India"
  },
  {
    "name": "Prof. HASHIM BISALLAH",
    "affiliation": "University of Abuja, Nigeria"
  },
  {
    "name": "Prof. Krishna Pratap Singh",
    "affiliation": "IIIT Allahabad"
  },
  {
    "name": "Dr. Amit Kumar Tiwari",
    "affiliation": "REC Mirzapur"
  },
  {
    "name": "Dr. Mahendra Tiwari",
    "affiliation": "Universsity of Allahabad"
  },
  {
    "name": "Dr. Mahendra Pratap Yadav",
    "affiliation": "Indian Institute of Information Technology (IIIT) Pune"
  },
  {
    "name": "Dr Manish Gupta",
    "affiliation": "Manipal University Jaipur, India"
  },
  {
    "name": "Dr. Manish Kumar",
    "affiliation": "IIIT Allahabad"
  },
  {
    "name": "Prof. Mayank Pandey",
    "affiliation": "MNNIT Allahabad"
  },
  {
    "name": "Dr Manmohan Mishra",
    "affiliation": "United Institute of Management, India"
  },
  {
    "name": "Dr. Manish Khare",
    "affiliation": "University of Allahabad"
  },
  {
    "name": "Dr. Mainejar Yadav",
    "affiliation": "Rec Sonbhadra"
  },
  {
    "name": "Prof. (Dr.) Mohit Gangwar",
    "affiliation": "REC, Pratapgarh"
  },
  {
    "name": "Dr. Muneendra Ojha",
    "affiliation": "IIIT Allahabad"
  },
  {
    "name": "Dr. Naveen Kumar",
    "affiliation": "SVNIT Surat, India"
  },
  {
    "name": "Dr. Navjot Singh",
    "affiliation": "IIIT Allahabad"
  },
  {
    "name": "Dr. Prince Rajpoot",
    "affiliation": "REC Mirzapur"
  },
  {
    "name": "Dr. Rajitha B",
    "affiliation": "MNNIT Allahabad"
  },
  {
    "name": "Dr. Rajwant Singh Rao",
    "affiliation": "Guru Ghasidas Vishwavidyalaya, Bilaspur"
  },
  {
    "name": "Dr. Ranvijay",
    "affiliation": "MNNIT Allahabad"
  },
  {
    "name": "Prof Ashish Khare",
    "affiliation": "University of Allahabad"
  },
  {
    "name": "Dr. Rohit Kumar Sachan",
    "affiliation": "Sharda University, Greater Noida"
  },
  {
    "name": "Prof. R.S. Yadav",
    "affiliation": "MNNIT Allahabad"
  },
  {
    "name": "Dr. Sarsij Tripathi",
    "affiliation": "MNNIT Allahabad"
  },
  {
    "name": "Dr. Shabir Ali",
    "affiliation": "Galgotias University"
  },
  {
    "name": "Dr. Shashank Srivastava",
    "affiliation": "MNNIT Allahabad"
  },
  {
    "name": "Prof. Sonali Agarwal",
    "affiliation": "IIIT Allahabad"
  },
  {
    "name": "Prof Shekhar Verma",
    "affiliation": "IIIT Allahabad"
  },
  {
    "name": "Dr. Upendra Kumar",
    "affiliation": "IET Lucknow"
  },
  {
    "name": "Dr. Utkarsh Goel",
    "affiliation": "IIIT Allahabad, India"
  },
  {
    "name": "Prof. Vrijendra Singh",
    "affiliation": "IIIT Allahabad"
  },
  {
    "name": "Dr. Manoj Wairiya",
    "affiliation": "MNNIT Allahabad"
  },
  {
    "name": "Dr. Ashutosh Kumar Tripathi",
    "affiliation": "United University, Prayagraj, India"
  },
  {
    "name": "Dr. Prashant Shukla",
    "affiliation": "United University, Prayagraj, India"
  },
  {
    "name": "Dr. Manoj Kumar Pal",
    "affiliation": "United University, Prayagraj, India"
  },
  {
    "name": "Dr. Umakant Singh",
    "affiliation": "United University, Prayagraj, India"
  },
  {
    "name": "Dr. Mukund Pratap Singh",
    "affiliation": "Bennett University, Greater Noida"
  },
  {
    "name": "Dr. Rahul Bhandari",
    "affiliation": "Chandigarh University, Punjab, India"
  },
  {
    "name": "Dr. Tribhuvan Singh",
    "affiliation": "Siksha O Anusandhan (Deemed to be University), Bhubaneswar, Odisha, India"
  },
  {
    "name": "Dr. Rakesh Ahuja",
    "affiliation": "SRM University, Sonipat, India"
  },
  {
    "name": "Dr. Vijendra Pratap Singh",
    "affiliation": "Mahatma Gandhi Kashi Vidyapith, Varanasi, India"
  },
  {
    "name": "Dr Ahona Ghosh",
    "affiliation": "CSE, Techno India University, West Bengal"
  },
  {
    "name": "Dr.H.HANNAH INBARANI",
    "affiliation": "Computer Science, Periyar University"
  },
  {
    "name": "Deepak Kumar",
    "affiliation": "Nalanda University"
  },
  {
    "name": "Dr. Bishwa Ranjan Das",
    "affiliation": "Computer Application Dept., IIMT, Bhubaneswar"
  },
  {
    "name": "Dr. Chetan Dudhagara",
    "affiliation": "Information Technology, International Agribusiness Management Institute"
  },
  {
    "name": "Dr. Vartika Sharma",
    "affiliation": "Dept. of CSE, Vidyavardhaka College of Engineering, Mysore, Karnataka"
  },
  {
    "name": "Dr. Patnala S. R. Chandra Murty",
    "affiliation": "Dept. of CSE, Koneru Lakshmaiah Education Foundation (KLEF), Deemed to be University"
  },
  {
    "name": "Dr. NABANITA DAS",
    "affiliation": "Dept. of Computer Science and Engineering, Meghnad Saha Institute of Technology"
  },
  {
    "name": "Dr P Ashok",
    "affiliation": "Symbiosis Institute of Digital and Telecom Management (SIDTM), Symbiosis International (Deemed University) (SIU), Lavale, Pune, Maharashtra, India"
  },
  {
    "name": "Dr S Srinivasulu Raju",
    "affiliation": "ECE, SIDDHARTHA ACADEMY OF HIGHER EDUCATION, VIJAYAWADA"
  },
  {
    "name": "Thamil vaani Arvaree",
    "affiliation": "Faculty of science and engineering, university of Nottingham Malaysia"
  },
  {
    "name": "Rathna Jyothi Chaduvula",
    "affiliation": "Computer science and engineering,Koneru Lakshmaiah Education Foundation Deemed to be university"
  },
  {
    "name": "Dr Prasath Alias Surendhar S",
    "affiliation": "Biomedical Engineering/ Sri Muthukumaran Institute of Technology"
  },
  {
    "name": "Prof Saikumar Tara",
    "affiliation": "ECE ,BVRIT HYDERABAD College of Engineering for Women"
  },
  {
    "name": "Dr. Namrata Nagpal",
    "affiliation": "AIIT, Amity University, Lucknow"
  },
  {
    "name": "Dr. Gajanan Uttam Patil",
    "affiliation": "E&TC Engineering-HSM'S, SSGBCOE&T, BHUSAWAL"
  },
  {
    "name": "Dr. Punam Kumari",
    "affiliation": "Computer Science , Amity University Bengaluru karnataka India"
  },
  {
    "name": "Sanjay Nalbalwar",
    "affiliation": "DBATU LONERE"
  },
  {
    "name": "Dr Tulika Narang",
    "affiliation": "United University"
  },
  {
    "name": "Chandrakant kumar Singh",
    "affiliation": "Computer Science UP Rajarshi Tandon Open University paryagraj"
  },
  {
    "name": "Dr. Varun Chand H",
    "affiliation": "CSE, College of Engineering Perumon, Kerala"
  },
  {
    "name": "Dr Sanjiwani",
    "affiliation": "Business Analytics , KJ Somaiya Institute of Management Mumbai"
  },
  {
    "name": "Dr. T. Ananth Kumar",
    "affiliation": "Computer Science and Engineering, IFET college of Engineering"
  },
  {
    "name": "Arunadevi Thirumalraj",
    "affiliation": "K. Ramakrishnan College of Technology"
  },
  {
    "name": "Dr.Jeevana Jyothi Pujari",
    "affiliation": "School of computer science and organization, VIT-AP"
  },
  {
    "name": "Dr Kapil Chaudhary",
    "affiliation": "Computer science and engineering , Bipin Tripathi Kumaun Institute of technology"
  },
  {
    "name": "Dr.Amaresh A M",
    "affiliation": "Computer Science and Engineering, JSS Science and Technology University mysuru"
  },
  {
    "name": "Dr. Banupriya N",
    "affiliation": "CSE / SRM Institute of Science and technology, Ramapuram campus, Chennai"
  },
  {
    "name": "Dr. Phaneendra Varma Chintalapati",
    "affiliation": "Computer Science and Engineering, Vishnu Women's University"
  },
  {
    "name": "Dr.Hardik Mahendrabhai Patel",
    "affiliation": "Vidush Somany Institute of Technology and Research,Kadi"
  },
  {
    "name": "Sivakumari bondalapati",
    "affiliation": "Electronics and communication engineering Bapatla women's engineering college"
  },
  {
    "name": "Dr. Shallu Sharma",
    "affiliation": "Computer science and applications, Lyallpur Khalsa College Kapurthala"
  },
  {
    "name": "Dr. Om Prakash",
    "affiliation": "CS Department, KIET Deemed to be University, Ghaziabad, Uttar Pradesh, India"
  },
  {
    "name": "Tanuj Surve",
    "affiliation": "Technology and Management"
  },
  {
    "name": "Dr Saleem S Tevaramani",
    "affiliation": "Dept of ECE KSIT Bengaluru"
  },
  {
    "name": "Dr Shimpy Goyal",
    "affiliation": "CSE GALGOTIAS COLLEGE OF Engineering & Technology"
  },
  {
    "name": "Aanchal Vij",
    "affiliation": "IILM UNIVERSITY"
  },
  {
    "name": "Ruby Panwar",
    "affiliation": "Computer engineering, GLA University"
  },
  {
    "name": "Dr. Akkem Yaganteeswarudu",
    "affiliation": "Associate professor BVRIT , Data scientist Deloitte"
  },
  {
    "name": "Sindhu P M",
    "affiliation": "School of AI and Future Technologies"
  },
  {
    "name": "Dr. Manish Babasaheb Gudadhe",
    "affiliation": "CSE(Data Science), St. Vincent Pallotti College if Engineering and Technology, Nagpur"
  },
  {
    "name": "Dr. Subhadip Mukherjee",
    "affiliation": "Dept. of Computer Science"
  },
  {
    "name": "Manpreet Kaur Aiden",
    "affiliation": "Computer science engineering, NOIDA INSTITUTE OF ENGINEERING AND TECHNOLOGY"
  },
  {
    "name": "Dr. Naga Raju Challa",
    "affiliation": "Department of ECE, Bapatla Engineering College"
  },
  {
    "name": "Nitesh Kumar",
    "affiliation": "Computer Applications"
  },
  {
    "name": "Dr. Juily tarade",
    "affiliation": "Artificial Intelligence and Machine Learning, st. John College of Engineering and Management, palghar"
  },
  {
    "name": "Dhruv Shah",
    "affiliation": "University Institute of Computing, Chandigarh University"
  },
  {
    "name": "Dr. Ghanshyam Singh",
    "affiliation": "Electronics and Communication"
  },
  {
    "name": "Prerna Mehta",
    "affiliation": "MATS University Raipur Chhattisgarh India"
  },
  {
    "name": "Dr. Amit Dutta",
    "affiliation": "Computer Applications, Assam Don Bosco University"
  },
  {
    "name": "Dr. Aleem Ali",
    "affiliation": "Computer Science & Engineering, Chandigarh University"
  },
  {
    "name": "Dr Md Ibrar",
    "affiliation": "Computer science (RLSY COLLEGE, RANCHI UNIVERSITY)"
  },
  {
    "name": "Shubham Sunil Patil",
    "affiliation": "Warana University, Kolhapur, Maharashtra, India"
  },
  {
    "name": "Dr Sonali Gupta",
    "affiliation": "Computer science and engineering, J C Bose UST , YMCA , faridabad"
  },
  {
    "name": "DR. HARDEEP SINGH",
    "affiliation": "CENTER FOR RESEARCH & INNOVATION, AMRITSAR GROUP OF COLLEGES, AMRITSAR (PUNJAB) INDIA"
  },
  {
    "name": "Dr. Priyanka More",
    "affiliation": "Vishwakarma Institute of Technology Pune Department of"
  },
  {
    "name": "Dr. Gaurav Yadav",
    "affiliation": "Centre for Internet of Things, Siksha O Anusandhan (Deemed to be) University"
  }
];

const CommitteMember = () => {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const filteredTpc = tpcMembers
    .map((m, i) => ({ ...m, sno: i + 1 }))
    .filter((m) => !q || `${m.name} ${m.affiliation}`.toLowerCase().includes(q));

  return (
    <section
      id="committee"
      className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-blue-950 pt-24 pb-20 px-4"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* Header */}
      <div className="text-center mb-12">
        <span className="inline-block px-5 py-2 bg-indigo-500/10 text-indigo-200 text-xs sm:text-sm font-semibold rounded-full border border-indigo-400/30 mb-6 tracking-[0.28em] uppercase">
          ConCISE 2027
        </span>
        <h1
          className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-white mb-5 leading-tight tracking-tight"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Conference{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400">
            Committees
          </span>
        </h1>
        <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
          Meet the esteemed members contributing to the success of ConCISE-2027.
        </p>
        <div className="mt-7 flex justify-center items-center gap-2">
          <div className="h-1 w-14 rounded-full bg-cyan-400"></div>
          <div className="h-1 w-8 rounded-full bg-blue-400"></div>
          <div className="h-1 w-4 rounded-full bg-violet-400"></div>
        </div>
      </div>

      {/* Committee Table */}
      <div className="max-w-6xl mx-auto overflow-x-auto rounded-xl shadow-2xl shadow-indigo-950/50">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="bg-gradient-to-r from-cyan-600 via-blue-600 to-violet-600 text-white">
              <th className="w-1/4 border border-white/20 px-4 sm:px-6 py-4 text-xs sm:text-sm font-bold tracking-[0.18em] uppercase">
                Committee
              </th>
              <th className="border border-white/20 px-4 sm:px-6 py-4 text-xs sm:text-sm font-bold tracking-[0.18em] uppercase">
                Members
              </th>
            </tr>
          </thead>
          <tbody>
            {committeeData.map((committee, index) => (
              <tr
                key={index}
                className={`transition-colors duration-300 hover:bg-white/[0.08] ${
                  index % 2 === 0 ? "bg-white/[0.04]" : "bg-white/[0.08]"
                }`}
              >
                <td className="align-top border border-white/15 px-4 sm:px-6 py-4 font-bold text-cyan-300">
                  {committee.title}
                </td>
                <td className="align-top border border-white/15 px-4 sm:px-6 py-4 text-slate-200 leading-7">
                  {committee.members.map((member, idx) => (
                    <div key={idx}>{member}</div>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* AAIA - Advisory Board Members */}
      <div className="text-center mt-20 mb-10">
        <h2
          className="text-3xl sm:text-4xl font-semibold text-white tracking-tight"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          AAIA -{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400">
            Advisory Board Members
          </span>
        </h2>
        <p className="mt-3 text-base sm:text-lg text-slate-300">International Advisory Committee</p>
        <div className="mt-5 flex justify-center items-center gap-2">
          <div className="h-1 w-14 rounded-full bg-cyan-400"></div>
          <div className="h-1 w-8 rounded-full bg-blue-400"></div>
          <div className="h-1 w-4 rounded-full bg-violet-400"></div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto overflow-x-auto rounded-xl shadow-2xl shadow-indigo-950/50">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="bg-gradient-to-r from-cyan-600 via-blue-600 to-violet-600 text-white">
              <th className="w-16 border border-white/20 px-4 py-4 text-xs sm:text-sm font-bold tracking-[0.18em] uppercase">
                S.No.
              </th>
              <th className="border border-white/20 px-4 sm:px-6 py-4 text-xs sm:text-sm font-bold tracking-[0.18em] uppercase">
                Name
              </th>
              <th className="border border-white/20 px-4 sm:px-6 py-4 text-xs sm:text-sm font-bold tracking-[0.18em] uppercase">
                Affiliation
              </th>
            </tr>
          </thead>
          <tbody>
            {advisoryMembers.map((m, i) => (
              <tr
                key={i}
                className={`transition-colors duration-300 hover:bg-white/[0.08] ${
                  i % 2 === 0 ? "bg-white/[0.04]" : "bg-white/[0.08]"
                }`}
              >
                <td className="border border-white/15 px-4 py-3 text-slate-400">{i + 1}</td>
                <td className="border border-white/15 px-4 sm:px-6 py-3 font-semibold text-slate-100">
                  {m.name}
                </td>
                <td className="border border-white/15 px-4 sm:px-6 py-3 text-slate-300">{m.affiliation}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Technical Program Committee */}
      <div className="text-center mt-20 mb-10">
        <h2
          className="text-3xl sm:text-4xl font-semibold text-white tracking-tight"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Technical Program{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400">
            Committee Members
          </span>
        </h2>
        <div className="mt-5 flex justify-center items-center gap-2">
          <div className="h-1 w-14 rounded-full bg-cyan-400"></div>
          <div className="h-1 w-8 rounded-full bg-blue-400"></div>
          <div className="h-1 w-4 rounded-full bg-violet-400"></div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mb-4 flex justify-end">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name or affiliation..."
          className="w-full sm:w-80 rounded-lg border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
        />
      </div>

      <div className="max-w-6xl mx-auto overflow-x-auto rounded-xl shadow-2xl shadow-indigo-950/50">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="bg-gradient-to-r from-cyan-600 via-blue-600 to-violet-600 text-white">
              <th className="w-16 border border-white/20 px-4 py-4 text-xs sm:text-sm font-bold tracking-[0.18em] uppercase">
                S.No.
              </th>
              <th className="border border-white/20 px-4 sm:px-6 py-4 text-xs sm:text-sm font-bold tracking-[0.18em] uppercase">
                Name
              </th>
              <th className="border border-white/20 px-4 sm:px-6 py-4 text-xs sm:text-sm font-bold tracking-[0.18em] uppercase">
                Affiliation
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredTpc.map((m, i) => (
              <tr
                key={m.sno}
                className={`transition-colors duration-300 hover:bg-white/[0.08] ${
                  i % 2 === 0 ? "bg-white/[0.04]" : "bg-white/[0.08]"
                }`}
              >
                <td className="border border-white/15 px-4 py-3 text-slate-400">{m.sno}</td>
                <td className="border border-white/15 px-4 sm:px-6 py-3 font-semibold text-slate-100">
                  {m.name}
                </td>
                <td className="border border-white/15 px-4 sm:px-6 py-3 text-slate-300">{m.affiliation}</td>
              </tr>
            ))}
            {filteredTpc.length === 0 && (
              <tr>
                <td colSpan={3} className="border border-white/15 px-4 py-6 text-center text-slate-400">
                  No member found for "{query}"
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default CommitteMember;
