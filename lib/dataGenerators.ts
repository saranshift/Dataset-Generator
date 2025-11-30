import { faker } from '@faker-js/faker';

export function generateValue(column: { type: string; name: string; options?: any }): string | number | boolean {
  const { type, options } = column;

  switch (type) {
    case 'firstName':
      return faker.person.firstName();
    
    case 'lastName':
      return faker.person.lastName();
    
    case 'fullName':
      return faker.person.fullName();
    
    case 'email':
      return faker.internet.email();
    
    case 'phone':
      return faker.phone.number();
    
    case 'date':
      const dateMin = options?.min ? new Date(options.min) : new Date('2020-01-01');
      const dateMax = options?.max ? new Date(options.max) : new Date();
      return faker.date.between({ from: dateMin, to: dateMax }).toISOString().split('T')[0];
    
    case 'datetime':
      const dtMin = options?.min ? new Date(options.min) : new Date('2020-01-01');
      const dtMax = options?.max ? new Date(options.max) : new Date();
      return faker.date.between({ from: dtMin, to: dtMax }).toISOString();
    
    case 'number':
      const min = options?.min ?? 0;
      const max = options?.max ?? 1000;
      const decimals = options?.decimals ?? 2;
      return parseFloat((Math.random() * (max - min) + min).toFixed(decimals));
    
    case 'integer':
      const intMin = options?.min ?? 0;
      const intMax = options?.max ?? 100;
      return Math.floor(Math.random() * (intMax - intMin + 1)) + intMin;
    
    case 'boolean':
      return Math.random() > 0.5;
    
    case 'uuid':
      return faker.string.uuid();
    
    case 'url':
      return faker.internet.url();
    
    case 'address':
      return faker.location.streetAddress();
    
    case 'city':
      return faker.location.city();
    
    case 'country':
      return faker.location.country();
    
    case 'zipCode':
      return faker.location.zipCode();
    
    case 'company':
      return faker.company.name();
    
    case 'jobTitle':
      return faker.person.jobTitle();
    
    case 'lorem':
      const words = options?.min ?? 10;
      return faker.lorem.words(words);
    
    case 'randomString':
      const length = options?.min ?? 10;
      return faker.string.alphanumeric(length);
    
    case 'customList':
      if (options?.customList && options.customList.length > 0) {
        const list = options.customList;
        return list[Math.floor(Math.random() * list.length)];
      }
      return '';
    
    case 'sequence':
      const start = options?.startValue ?? 1;
      const step = options?.step ?? 1;
      // This will be handled differently in the generation loop
      return start;
    
    // Education types - these need location context, handled in generateRow
    case 'schoolName':
    case 'collegeName':
    case 'universityName':
      // These will be generated with location context in generateRow
      return '';
    
    case 'courseName':
      const coursePrefixes = ['Introduction to', 'Advanced', 'Fundamentals of', 'Principles of', 'Applied'];
      const courseSubjects = ['Mathematics', 'Science', 'History', 'Literature', 'Computer Science', 'Biology', 'Chemistry', 'Physics', 'Economics', 'Psychology'];
      const prefix = coursePrefixes[Math.floor(Math.random() * coursePrefixes.length)];
      const subject = courseSubjects[Math.floor(Math.random() * courseSubjects.length)];
      return `${prefix} ${subject}`;
    
    case 'subject':
      const subjects = ['Mathematics', 'English', 'Science', 'History', 'Geography', 'Art', 'Music', 'Physical Education', 'Computer Science', 'Biology', 'Chemistry', 'Physics', 'Economics', 'Psychology', 'Sociology', 'Philosophy'];
      return subjects[Math.floor(Math.random() * subjects.length)];
    
    case 'grade':
      const letterGrades = ['A+', 'A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D+', 'D', 'D-', 'F'];
      return letterGrades[Math.floor(Math.random() * letterGrades.length)];
    
    case 'gradePercentage':
      return Math.floor(Math.random() * 101); // 0-100
    
    case 'gpa':
      return parseFloat((Math.random() * 4).toFixed(2)); // 0.0-4.0
    
    case 'degreeType':
      const degrees = ['Associate', 'Bachelor\'s', 'Master\'s', 'Doctorate', 'Certificate', 'Diploma'];
      return degrees[Math.floor(Math.random() * degrees.length)];
    
    case 'major':
      const majors = ['Computer Science', 'Business Administration', 'Engineering', 'Psychology', 'Biology', 'Chemistry', 'Mathematics', 'English', 'History', 'Economics', 'Political Science', 'Sociology', 'Art', 'Music', 'Education', 'Nursing', 'Medicine', 'Law'];
      return majors[Math.floor(Math.random() * majors.length)];
    
    case 'graduationYear':
      const currentYear = new Date().getFullYear();
      const minYear = currentYear - 10;
      const maxYear = currentYear + 5;
      return Math.floor(Math.random() * (maxYear - minYear + 1)) + minYear;
    
    case 'semester':
      const semesters = ['Fall', 'Spring', 'Summer', 'Winter'];
      return semesters[Math.floor(Math.random() * semesters.length)];
    
    case 'academicYear':
      const year = Math.floor(Math.random() * 5) + 2020; // 2020-2024
      return `${year}-${year + 1}`;
    
    default:
      return '';
  }
}

// Helper function to generate school/college/university name based on location
function generateEducationInstitution(type: 'schoolName' | 'collegeName' | 'universityName', city: string, country: string): string {
  const cityName = city.split(' ')[0]; // Get first word of city name
  const cityShort = cityName.length > 10 ? cityName.substring(0, 10) : cityName;
  const cityClean = cityShort.replace(/[^a-zA-Z]/g, ''); // Remove special characters
  
  if (type === 'schoolName') {
    const schoolTypes = ['Elementary School', 'High School', 'Middle School', 'Academy', 'Preparatory School', 'Primary School', 'Secondary School'];
    const schoolType = schoolTypes[Math.floor(Math.random() * schoolTypes.length)];
    const prefixes = [
      `${cityClean} ${schoolType}`,
      `${cityClean} Central ${schoolType}`,
      `${cityClean} Public ${schoolType}`,
      `${cityClean} Charter ${schoolType}`,
      `${cityClean} International ${schoolType}`,
    ];
    return prefixes[Math.floor(Math.random() * prefixes.length)];
  } else if (type === 'collegeName') {
    const collegeTypes = ['Community College', 'College', 'State College', 'Technical College', 'Junior College'];
    const collegeType = collegeTypes[Math.floor(Math.random() * collegeTypes.length)];
    const prefixes = [
      `${cityClean} ${collegeType}`,
      `${cityClean} State ${collegeType}`,
      `${cityClean} Community ${collegeType}`,
      `${cityClean} Technical ${collegeType}`,
    ];
    return prefixes[Math.floor(Math.random() * prefixes.length)];
  } else { // universityName
    const universityTypes = ['University', 'State University', 'Technical University', 'Institute of Technology', 'University of', 'International University'];
    const universityType = universityTypes[Math.floor(Math.random() * universityTypes.length)];
    const prefixes = [
      `${cityClean} ${universityType}`,
      `${cityClean} State ${universityType}`,
      `${cityClean} Tech ${universityType}`,
      `${cityClean} International ${universityType}`,
      `${universityType} ${cityClean}`,
    ];
    return prefixes[Math.floor(Math.random() * prefixes.length)];
  }
}

// Helper function to generate email from name
function generateEmailFromName(firstName: string, lastName: string): string {
  const formats = [
    `${firstName.toLowerCase()}.${lastName.toLowerCase()}`,
    `${firstName.toLowerCase()}${lastName.toLowerCase()}`,
    `${firstName.charAt(0).toLowerCase()}${lastName.toLowerCase()}`,
    `${firstName.toLowerCase()}.${lastName.toLowerCase()}${Math.floor(Math.random() * 999)}`,
  ];
  
  const selectedFormat = formats[Math.floor(Math.random() * formats.length)];
  const domains = ['gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com', 'example.com'];
  const domain = domains[Math.floor(Math.random() * domains.length)];
  
  return `${selectedFormat}@${domain}`;
}

export function generateRow(columns: any[], rowIndex: number): Record<string, any> {
  const row: Record<string, any> = {};
  let firstName = '';
  let lastName = '';
  let fullName = '';
  
  // First pass: Generate all name-related fields
  columns.forEach((column) => {
    if (column.type === 'firstName') {
      firstName = faker.person.firstName();
      row[column.name] = firstName;
    } else if (column.type === 'lastName') {
      lastName = faker.person.lastName();
      row[column.name] = lastName;
    } else if (column.type === 'fullName') {
      fullName = faker.person.fullName();
      row[column.name] = fullName;
      // Extract first and last name from full name for email generation
      const nameParts = fullName.split(' ');
      if (nameParts.length >= 2) {
        firstName = nameParts[0];
        lastName = nameParts[nameParts.length - 1];
      } else if (nameParts.length === 1) {
        firstName = nameParts[0];
        lastName = '';
      }
    }
  });
  
  // If we have firstName or lastName but not both, generate the missing one
  if (firstName && !lastName) {
    lastName = faker.person.lastName();
  } else if (lastName && !firstName) {
    firstName = faker.person.firstName();
  } else if (!firstName && !lastName) {
    // If no name fields, generate both for potential email use
    firstName = faker.person.firstName();
    lastName = faker.person.lastName();
  }
  
  // Second pass: Generate all other fields, using names for email
  columns.forEach((column) => {
    // Skip if already generated in first pass
    if (row[column.name] !== undefined) {
      return;
    }
    
    if (column.type === 'sequence') {
      const start = column.options?.startValue ?? 1;
      const step = column.options?.step ?? 1;
      row[column.name] = start + (rowIndex * step);
    } else if (column.type === 'email') {
      // Generate email based on name if available
      let email: string;
      if (firstName && lastName) {
        email = generateEmailFromName(firstName, lastName);
      } else {
        // Fallback to random email if no names available
        email = faker.internet.email();
      }
      
      // Apply prefix/suffix if specified
      if (column.options?.prefix) {
        email = column.options.prefix + email;
      }
      if (column.options?.suffix) {
        email = email + column.options.suffix;
      }
      
      row[column.name] = email;
    } else {
      let value = generateValue(column);
      
      // Apply prefix/suffix if specified
      if (column.options?.prefix) {
        value = column.options.prefix + String(value);
      }
      if (column.options?.suffix) {
        value = String(value) + column.options.suffix;
      }
      
      row[column.name] = value;
    }
  });
  
  return row;
}

