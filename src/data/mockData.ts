export interface User {
  user_id: number;
  full_name: string;
  reg_no: string;
  email: string;
  role: 'admin' | 'operator' | 'student';
}

export interface Category {
  category_id: number;
  category_name: string;
  priority_level: number;
  icon: string;
}

export interface Location {
  location_id: number;
  location_name: string;
  building: string;
}

export interface FoundItem {
  item_id: number;
  title: string;
  category_id: number;
  location_id: number;
  logged_by: number;
  found_date: string;
  status: 'available' | 'claimed' | 'returned';
  description: string;
  image_url?: string;
}

export interface LostReport {
  report_id: number;
  user_id: number;
  category_id: number;
  location_id: number;
  lost_date: string;
  status: 'pending' | 'matched' | 'recovered';
  description: string;
}

export interface ClaimRequest {
  claim_id: number;
  item_id: number;
  user_id: number;
  request_time: string;
  status: 'pending' | 'approved' | 'rejected';
  approved_by?: number;
}

export interface AuditLogEntry {
  log_id: number;
  claim_id: number;
  old_status: string;
  new_status: string;
  changed_by: number;
  log_time: string;
  item_title: string;
  claimant_name: string;
}

export const users: User[] = [
  { user_id: 1, full_name: 'Muhammad Tauseeq Azhar', reg_no: 'B25F0595CS028', email: 'tauseeq@paf-iast.edu.pk', role: 'admin' },
  { user_id: 2, full_name: 'Rushaan Shahid', reg_no: 'B25F0347CS023', email: 'rushaan@paf-iast.edu.pk', role: 'operator' },
  { user_id: 3, full_name: 'Sarim Nadeem', reg_no: 'B25F0656CS005', email: 'sarim@paf-iast.edu.pk', role: 'student' },
  { user_id: 4, full_name: 'Ayesha Khan', reg_no: 'B25F0112CS015', email: 'ayesha@paf-iast.edu.pk', role: 'student' },
  { user_id: 5, full_name: 'Ahmed Raza', reg_no: 'B25F0234CS019', email: 'ahmed@paf-iast.edu.pk', role: 'student' },
  { user_id: 6, full_name: 'Fatima Ali', reg_no: 'B25F0445CS022', email: 'fatima@paf-iast.edu.pk', role: 'operator' },
];

export const categories: Category[] = [
  { category_id: 1, category_name: 'ID Card', priority_level: 5, icon: '🪪' },
  { category_id: 2, category_name: 'Laptop', priority_level: 5, icon: '💻' },
  { category_id: 3, category_name: 'Mobile Phone', priority_level: 4, icon: '📱' },
  { category_id: 4, category_name: 'Wallet', priority_level: 4, icon: '👛' },
  { category_id: 5, category_name: 'Keys', priority_level: 3, icon: '🔑' },
  { category_id: 6, category_name: 'Books', priority_level: 2, icon: '📚' },
  { category_id: 7, category_name: 'Clothing', priority_level: 2, icon: '👕' },
  { category_id: 8, category_name: 'Electronics', priority_level: 4, icon: '🎧' },
  { category_id: 9, category_name: 'Other', priority_level: 1, icon: '📦' },
];

export const locations: Location[] = [
  { location_id: 1, location_name: 'Main Library', building: 'Academic Block A' },
  { location_id: 2, location_name: 'Cafeteria', building: 'Student Center' },
  { location_id: 3, location_name: 'Computer Lab', building: 'CS Building' },
  { location_id: 4, location_name: 'Parking Area', building: 'Main Gate' },
  { location_id: 5, location_name: 'Lecture Hall 3', building: 'Academic Block B' },
  { location_id: 6, location_name: 'Sports Complex', building: 'Recreation Block' },
  { location_id: 7, location_name: 'Hostel Block', building: 'Residential Area' },
  { location_id: 8, location_name: 'Admin Office', building: 'Admin Block' },
];

export const foundItems: FoundItem[] = [
  { item_id: 1, title: 'Blue Student ID Card', category_id: 1, location_id: 1, logged_by: 2, found_date: '2026-12-20', status: 'available', description: 'Blue PAF-IAST student ID card found near the reading area' },
  { item_id: 2, title: 'MacBook Pro (Silver)', category_id: 2, location_id: 3, logged_by: 2, found_date: '2026-12-19', status: 'available', description: 'Silver MacBook Pro 14" with stickers on the lid, found in Computer Lab 2' },
  { item_id: 3, title: 'iPhone 15 (Black Case)', category_id: 3, location_id: 2, logged_by: 6, found_date: '2026-12-21', status: 'claimed', description: 'iPhone 15 in a black silicone case, found near the food court' },
  { item_id: 4, title: 'Brown Leather Wallet', category_id: 4, location_id: 5, logged_by: 2, found_date: '2026-12-18', status: 'returned', description: 'Brown leather wallet with some cash and cards' },
  { item_id: 5, title: 'Car Keys (Toyota)', category_id: 5, location_id: 4, logged_by: 6, found_date: '2026-12-22', status: 'available', description: 'Toyota car key with a red keychain' },
  { item_id: 6, title: 'Database Systems Textbook', category_id: 6, location_id: 1, logged_by: 2, found_date: '2026-12-21', status: 'available', description: 'Silberschatz Database System Concepts 7th Edition with notes inside' },
  { item_id: 7, title: 'AirPods Pro', category_id: 8, location_id: 6, logged_by: 6, found_date: '2026-12-22', status: 'available', description: 'Apple AirPods Pro in white case, found near the gym entrance' },
  { item_id: 8, title: 'Grey Hoodie', category_id: 7, location_id: 2, logged_by: 2, found_date: '2026-12-20', status: 'available', description: 'Grey oversized hoodie, size L, left on cafeteria bench' },
  { item_id: 9, title: 'USB Flash Drive (64GB)', category_id: 9, location_id: 3, logged_by: 6, found_date: '2026-12-23', status: 'available', description: 'Kingston 64GB USB drive with blue cap' },
  { item_id: 10, title: 'Water Bottle (Steel)', category_id: 9, location_id: 5, logged_by: 2, found_date: '2026-12-22', status: 'available', description: 'Stainless steel water bottle with university sticker' },
];

export const lostReports: LostReport[] = [
  { report_id: 1, user_id: 3, category_id: 1, location_id: 1, lost_date: '2026-12-20', status: 'matched', description: 'Lost my blue student ID card near the library' },
  { report_id: 2, user_id: 4, category_id: 2, location_id: 3, lost_date: '2026-12-19', status: 'pending', description: 'Lost my silver MacBook Pro in the computer lab' },
  { report_id: 3, user_id: 5, category_id: 3, location_id: 2, lost_date: '2026-12-21', status: 'matched', description: 'Lost my iPhone 15 at the cafeteria' },
  { report_id: 4, user_id: 3, category_id: 5, location_id: 4, lost_date: '2026-12-22', status: 'pending', description: 'Lost my car keys in the parking area' },
  { report_id: 5, user_id: 4, category_id: 6, location_id: 1, lost_date: '2026-12-21', status: 'pending', description: 'Lost my database textbook at the library' },
];

export const claimRequests: ClaimRequest[] = [
  { claim_id: 1, item_id: 1, user_id: 3, request_time: '2026-12-20 14:30:00', status: 'pending', approved_by: undefined },
  { claim_id: 2, item_id: 2, user_id: 4, request_time: '2026-12-19 16:45:00', status: 'pending', approved_by: undefined },
  { claim_id: 3, item_id: 3, user_id: 5, request_time: '2026-12-21 11:20:00', status: 'approved', approved_by: 2 },
  { claim_id: 4, item_id: 4, user_id: 5, request_time: '2026-12-18 09:15:00', status: 'approved', approved_by: 6 },
  { claim_id: 5, item_id: 5, user_id: 3, request_time: '2026-12-22 10:00:00', status: 'pending', approved_by: undefined },
  { claim_id: 6, item_id: 7, user_id: 4, request_time: '2026-12-22 15:30:00', status: 'pending', approved_by: undefined },
  { claim_id: 7, item_id: 2, user_id: 5, request_time: '2026-12-20 09:00:00', status: 'pending', approved_by: undefined },
];

export const auditLog: AuditLogEntry[] = [
  { log_id: 1, claim_id: 3, old_status: 'pending', new_status: 'approved', changed_by: 2, log_time: '2026-12-21 12:00:00', item_title: 'iPhone 15 (Black Case)', claimant_name: 'Ahmed Raza' },
  { log_id: 2, claim_id: 4, old_status: 'pending', new_status: 'approved', changed_by: 6, log_time: '2026-12-18 10:30:00', item_title: 'Brown Leather Wallet', claimant_name: 'Ahmed Raza' },
  { log_id: 3, claim_id: 1, old_status: 'pending', new_status: 'pending', changed_by: 2, log_time: '2026-12-20 14:30:00', item_title: 'Blue Student ID Card', claimant_name: 'Sarim Nadeem' },
  { log_id: 4, claim_id: 2, old_status: 'pending', new_status: 'pending', changed_by: 2, log_time: '2026-12-19 16:45:00', item_title: 'MacBook Pro (Silver)', claimant_name: 'Ayesha Khan' },
];

export const dashboardStats = {
  totalFound: 10,
  totalLost: 5,
  totalReturned: 2,
  pendingClaims: 4,
  availableItems: 7,
  matchedItems: 2,
};
