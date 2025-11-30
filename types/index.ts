export type ColumnType = 
  | 'firstName'
  | 'lastName'
  | 'fullName'
  | 'email'
  | 'phone'
  | 'date'
  | 'datetime'
  | 'number'
  | 'integer'
  | 'boolean'
  | 'uuid'
  | 'url'
  | 'address'
  | 'city'
  | 'country'
  | 'zipCode'
  | 'company'
  | 'jobTitle'
  | 'lorem'
  | 'randomString'
  | 'customList'
  | 'sequence'
  | 'schoolName'
  | 'collegeName'
  | 'universityName'
  | 'courseName'
  | 'subject'
  | 'grade'
  | 'gradePercentage'
  | 'gpa'
  | 'degreeType'
  | 'major'
  | 'graduationYear'
  | 'semester'
  | 'academicYear';

export interface ColumnConfig {
  id: string;
  name: string;
  type: ColumnType;
  options?: {
    min?: number;
    max?: number;
    format?: string;
    customList?: string[];
    prefix?: string;
    suffix?: string;
    decimals?: number;
    startValue?: number;
    step?: number;
  };
}

export interface DatasetTemplate {
  name: string;
  columns: ColumnConfig[];
  recordCount: number;
}


