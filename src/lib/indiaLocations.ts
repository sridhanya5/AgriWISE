// ─────────────────────────────────────────────
//  India States & Major Districts / Cities
//  Used for the location search autocomplete
// ─────────────────────────────────────────────

export interface IndiaLocation {
    name: string;          // City/district name (used for OWM API query)
    display: string;       // Human-friendly display label
    state: string;         // State name
    type: 'state-capital' | 'district' | 'major-city';
}

export const INDIA_LOCATIONS: IndiaLocation[] = [
    // ── Andhra Pradesh ──────────────────────────
    { name: 'Visakhapatnam', display: 'Visakhapatnam', state: 'Andhra Pradesh', type: 'major-city' },
    { name: 'Vijayawada', display: 'Vijayawada', state: 'Andhra Pradesh', type: 'major-city' },
    { name: 'Amaravati', display: 'Amaravati (Capital)', state: 'Andhra Pradesh', type: 'state-capital' },
    { name: 'Guntur', display: 'Guntur', state: 'Andhra Pradesh', type: 'district' },
    { name: 'Tirupati', display: 'Tirupati', state: 'Andhra Pradesh', type: 'district' },
    { name: 'Kurnool', display: 'Kurnool', state: 'Andhra Pradesh', type: 'district' },
    { name: 'Nellore', display: 'Nellore', state: 'Andhra Pradesh', type: 'district' },

    // ── Arunachal Pradesh ───────────────────────
    { name: 'Itanagar', display: 'Itanagar (Capital)', state: 'Arunachal Pradesh', type: 'state-capital' },
    { name: 'Naharlagun', display: 'Naharlagun', state: 'Arunachal Pradesh', type: 'district' },

    // ── Assam ───────────────────────────────────
    { name: 'Guwahati', display: 'Guwahati', state: 'Assam', type: 'major-city' },
    { name: 'Dispur', display: 'Dispur (Capital)', state: 'Assam', type: 'state-capital' },
    { name: 'Silchar', display: 'Silchar', state: 'Assam', type: 'district' },
    { name: 'Dibrugarh', display: 'Dibrugarh', state: 'Assam', type: 'district' },
    { name: 'Jorhat', display: 'Jorhat', state: 'Assam', type: 'district' },

    // ── Bihar ───────────────────────────────────
    { name: 'Patna', display: 'Patna (Capital)', state: 'Bihar', type: 'state-capital' },
    { name: 'Gaya', display: 'Gaya', state: 'Bihar', type: 'district' },
    { name: 'Muzaffarpur', display: 'Muzaffarpur', state: 'Bihar', type: 'district' },
    { name: 'Bhagalpur', display: 'Bhagalpur', state: 'Bihar', type: 'district' },
    { name: 'Darbhanga', display: 'Darbhanga', state: 'Bihar', type: 'district' },
    { name: 'Purnia', display: 'Purnia', state: 'Bihar', type: 'district' },

    // ── Chhattisgarh ────────────────────────────
    { name: 'Raipur', display: 'Raipur (Capital)', state: 'Chhattisgarh', type: 'state-capital' },
    { name: 'Bilaspur', display: 'Bilaspur', state: 'Chhattisgarh', type: 'district' },
    { name: 'Durg', display: 'Durg', state: 'Chhattisgarh', type: 'district' },
    { name: 'Bhilai', display: 'Bhilai', state: 'Chhattisgarh', type: 'major-city' },

    // ── Goa ─────────────────────────────────────
    { name: 'Panaji', display: 'Panaji (Capital)', state: 'Goa', type: 'state-capital' },
    { name: 'Margao', display: 'Margao', state: 'Goa', type: 'district' },
    { name: 'Vasco da Gama', display: 'Vasco da Gama', state: 'Goa', type: 'major-city' },

    // ── Gujarat ─────────────────────────────────
    { name: 'Gandhinagar', display: 'Gandhinagar (Capital)', state: 'Gujarat', type: 'state-capital' },
    { name: 'Ahmedabad', display: 'Ahmedabad', state: 'Gujarat', type: 'major-city' },
    { name: 'Surat', display: 'Surat', state: 'Gujarat', type: 'major-city' },
    { name: 'Vadodara', display: 'Vadodara', state: 'Gujarat', type: 'major-city' },
    { name: 'Rajkot', display: 'Rajkot', state: 'Gujarat', type: 'major-city' },
    { name: 'Bhavnagar', display: 'Bhavnagar', state: 'Gujarat', type: 'district' },
    { name: 'Junagadh', display: 'Junagadh', state: 'Gujarat', type: 'district' },
    { name: 'Anand', display: 'Anand', state: 'Gujarat', type: 'district' },

    // ── Haryana ─────────────────────────────────
    { name: 'Chandigarh', display: 'Chandigarh (Capital)', state: 'Haryana', type: 'state-capital' },
    { name: 'Faridabad', display: 'Faridabad', state: 'Haryana', type: 'major-city' },
    { name: 'Gurugram', display: 'Gurugram', state: 'Haryana', type: 'major-city' },
    { name: 'Ambala', display: 'Ambala', state: 'Haryana', type: 'district' },
    { name: 'Hisar', display: 'Hisar', state: 'Haryana', type: 'district' },
    { name: 'Rohtak', display: 'Rohtak', state: 'Haryana', type: 'district' },
    { name: 'Karnal', display: 'Karnal', state: 'Haryana', type: 'district' },
    { name: 'Panipat', display: 'Panipat', state: 'Haryana', type: 'district' },

    // ── Himachal Pradesh ────────────────────────
    { name: 'Shimla', display: 'Shimla (Capital)', state: 'Himachal Pradesh', type: 'state-capital' },
    { name: 'Manali', display: 'Manali', state: 'Himachal Pradesh', type: 'district' },
    { name: 'Dharamsala', display: 'Dharamsala', state: 'Himachal Pradesh', type: 'district' },
    { name: 'Solan', display: 'Solan', state: 'Himachal Pradesh', type: 'district' },

    // ── Jharkhand ───────────────────────────────
    { name: 'Ranchi', display: 'Ranchi (Capital)', state: 'Jharkhand', type: 'state-capital' },
    { name: 'Jamshedpur', display: 'Jamshedpur', state: 'Jharkhand', type: 'major-city' },
    { name: 'Dhanbad', display: 'Dhanbad', state: 'Jharkhand', type: 'district' },
    { name: 'Bokaro', display: 'Bokaro', state: 'Jharkhand', type: 'district' },

    // ── Karnataka ───────────────────────────────
    { name: 'Bengaluru', display: 'Bengaluru (Capital)', state: 'Karnataka', type: 'state-capital' },
    { name: 'Mysuru', display: 'Mysuru', state: 'Karnataka', type: 'major-city' },
    { name: 'Hubli', display: 'Hubli-Dharwad', state: 'Karnataka', type: 'major-city' },
    { name: 'Mangalore', display: 'Mangaluru', state: 'Karnataka', type: 'major-city' },
    { name: 'Belagavi', display: 'Belagavi', state: 'Karnataka', type: 'district' },
    { name: 'Kalaburagi', display: 'Kalaburagi', state: 'Karnataka', type: 'district' },
    { name: 'Tumkur', display: 'Tumakuru', state: 'Karnataka', type: 'district' },
    { name: 'Davangere', display: 'Davangere', state: 'Karnataka', type: 'district' },
    { name: 'Shivamogga', display: 'Shivamogga', state: 'Karnataka', type: 'district' },
    { name: 'Hassan', display: 'Hassan', state: 'Karnataka', type: 'district' },

    // ── Kerala ──────────────────────────────────
    { name: 'Thiruvananthapuram', display: 'Thiruvananthapuram (Capital)', state: 'Kerala', type: 'state-capital' },
    { name: 'Kochi', display: 'Kochi (Ernakulam)', state: 'Kerala', type: 'major-city' },
    { name: 'Kozhikode', display: 'Kozhikode (Calicut)', state: 'Kerala', type: 'major-city' },
    { name: 'Thrissur', display: 'Thrissur', state: 'Kerala', type: 'district' },
    { name: 'Palakkad', display: 'Palakkad', state: 'Kerala', type: 'district' },
    { name: 'Alappuzha', display: 'Alappuzha', state: 'Kerala', type: 'district' },
    { name: 'Kollam', display: 'Kollam', state: 'Kerala', type: 'district' },
    { name: 'Malappuram', display: 'Malappuram', state: 'Kerala', type: 'district' },

    // ── Madhya Pradesh ──────────────────────────
    { name: 'Bhopal', display: 'Bhopal (Capital)', state: 'Madhya Pradesh', type: 'state-capital' },
    { name: 'Indore', display: 'Indore', state: 'Madhya Pradesh', type: 'major-city' },
    { name: 'Jabalpur', display: 'Jabalpur', state: 'Madhya Pradesh', type: 'major-city' },
    { name: 'Gwalior', display: 'Gwalior', state: 'Madhya Pradesh', type: 'major-city' },
    { name: 'Ujjain', display: 'Ujjain', state: 'Madhya Pradesh', type: 'district' },
    { name: 'Sagar', display: 'Sagar', state: 'Madhya Pradesh', type: 'district' },
    { name: 'Rewa', display: 'Rewa', state: 'Madhya Pradesh', type: 'district' },

    // ── Maharashtra ─────────────────────────────
    { name: 'Mumbai', display: 'Mumbai (Capital)', state: 'Maharashtra', type: 'state-capital' },
    { name: 'Pune', display: 'Pune', state: 'Maharashtra', type: 'major-city' },
    { name: 'Nagpur', display: 'Nagpur', state: 'Maharashtra', type: 'major-city' },
    { name: 'Nashik', display: 'Nashik', state: 'Maharashtra', type: 'district' },
    { name: 'Aurangabad', display: 'Aurangabad (Chh. Sambhajinagar)', state: 'Maharashtra', type: 'district' },
    { name: 'Solapur', display: 'Solapur', state: 'Maharashtra', type: 'district' },
    { name: 'Kolhapur', display: 'Kolhapur', state: 'Maharashtra', type: 'district' },
    { name: 'Amravati', display: 'Amravati', state: 'Maharashtra', type: 'district' },
    { name: 'Sangli', display: 'Sangli', state: 'Maharashtra', type: 'district' },
    { name: 'Jalgaon', display: 'Jalgaon', state: 'Maharashtra', type: 'district' },
    { name: 'Latur', display: 'Latur', state: 'Maharashtra', type: 'district' },
    { name: 'Ahmednagar', display: 'Ahmednagar', state: 'Maharashtra', type: 'district' },

    // ── Manipur ─────────────────────────────────
    { name: 'Imphal', display: 'Imphal (Capital)', state: 'Manipur', type: 'state-capital' },

    // ── Meghalaya ───────────────────────────────
    { name: 'Shillong', display: 'Shillong (Capital)', state: 'Meghalaya', type: 'state-capital' },

    // ── Mizoram ─────────────────────────────────
    { name: 'Aizawl', display: 'Aizawl (Capital)', state: 'Mizoram', type: 'state-capital' },

    // ── Nagaland ────────────────────────────────
    { name: 'Kohima', display: 'Kohima (Capital)', state: 'Nagaland', type: 'state-capital' },
    { name: 'Dimapur', display: 'Dimapur', state: 'Nagaland', type: 'major-city' },

    // ── Odisha ──────────────────────────────────
    { name: 'Bhubaneswar', display: 'Bhubaneswar (Capital)', state: 'Odisha', type: 'state-capital' },
    { name: 'Cuttack', display: 'Cuttack', state: 'Odisha', type: 'major-city' },
    { name: 'Rourkela', display: 'Rourkela', state: 'Odisha', type: 'major-city' },
    { name: 'Puri', display: 'Puri', state: 'Odisha', type: 'district' },
    { name: 'Sambalpur', display: 'Sambalpur', state: 'Odisha', type: 'district' },
    { name: 'Berhampur', display: 'Berhampur', state: 'Odisha', type: 'district' },

    // ── Punjab ──────────────────────────────────
    { name: 'Chandigarh', display: 'Chandigarh (Capital)', state: 'Punjab', type: 'state-capital' },
    { name: 'Ludhiana', display: 'Ludhiana', state: 'Punjab', type: 'major-city' },
    { name: 'Amritsar', display: 'Amritsar', state: 'Punjab', type: 'major-city' },
    { name: 'Jalandhar', display: 'Jalandhar', state: 'Punjab', type: 'major-city' },
    { name: 'Patiala', display: 'Patiala', state: 'Punjab', type: 'district' },
    { name: 'Bathinda', display: 'Bathinda', state: 'Punjab', type: 'district' },
    { name: 'Mohali', display: 'Mohali (SAS Nagar)', state: 'Punjab', type: 'district' },
    { name: 'Pathankot', display: 'Pathankot', state: 'Punjab', type: 'district' },

    // ── Rajasthan ───────────────────────────────
    { name: 'Jaipur', display: 'Jaipur (Capital)', state: 'Rajasthan', type: 'state-capital' },
    { name: 'Jodhpur', display: 'Jodhpur', state: 'Rajasthan', type: 'major-city' },
    { name: 'Udaipur', display: 'Udaipur', state: 'Rajasthan', type: 'major-city' },
    { name: 'Ajmer', display: 'Ajmer', state: 'Rajasthan', type: 'district' },
    { name: 'Kota', display: 'Kota', state: 'Rajasthan', type: 'district' },
    { name: 'Bikaner', display: 'Bikaner', state: 'Rajasthan', type: 'district' },
    { name: 'Alwar', display: 'Alwar', state: 'Rajasthan', type: 'district' },
    { name: 'Bharatpur', display: 'Bharatpur', state: 'Rajasthan', type: 'district' },

    // ── Sikkim ──────────────────────────────────
    { name: 'Gangtok', display: 'Gangtok (Capital)', state: 'Sikkim', type: 'state-capital' },

    // ── Tamil Nadu ──────────────────────────────
    { name: 'Chennai', display: 'Chennai (Capital)', state: 'Tamil Nadu', type: 'state-capital' },
    { name: 'Coimbatore', display: 'Coimbatore', state: 'Tamil Nadu', type: 'major-city' },
    { name: 'Madurai', display: 'Madurai', state: 'Tamil Nadu', type: 'major-city' },
    { name: 'Salem', display: 'Salem', state: 'Tamil Nadu', type: 'district' },
    { name: 'Tiruchirappalli', display: 'Tiruchirappalli (Trichy)', state: 'Tamil Nadu', type: 'district' },
    { name: 'Tirunelveli', display: 'Tirunelveli', state: 'Tamil Nadu', type: 'district' },
    { name: 'Erode', display: 'Erode', state: 'Tamil Nadu', type: 'district' },
    { name: 'Vellore', display: 'Vellore', state: 'Tamil Nadu', type: 'district' },
    { name: 'Thanjavur', display: 'Thanjavur', state: 'Tamil Nadu', type: 'district' },
    { name: 'Tiruppur', display: 'Tiruppur', state: 'Tamil Nadu', type: 'district' },

    // ── Telangana ───────────────────────────────
    { name: 'Hyderabad', display: 'Hyderabad (Capital)', state: 'Telangana', type: 'state-capital' },
    { name: 'Warangal', display: 'Warangal', state: 'Telangana', type: 'major-city' },
    { name: 'Nizamabad', display: 'Nizamabad', state: 'Telangana', type: 'district' },
    { name: 'Karimnagar', display: 'Karimnagar', state: 'Telangana', type: 'district' },
    { name: 'Khammam', display: 'Khammam', state: 'Telangana', type: 'district' },
    { name: 'Mahbubnagar', display: 'Mahbubnagar', state: 'Telangana', type: 'district' },

    // ── Tripura ─────────────────────────────────
    { name: 'Agartala', display: 'Agartala (Capital)', state: 'Tripura', type: 'state-capital' },

    // ── Uttar Pradesh ───────────────────────────
    { name: 'Lucknow', display: 'Lucknow (Capital)', state: 'Uttar Pradesh', type: 'state-capital' },
    { name: 'Kanpur', display: 'Kanpur', state: 'Uttar Pradesh', type: 'major-city' },
    { name: 'Agra', display: 'Agra', state: 'Uttar Pradesh', type: 'major-city' },
    { name: 'Varanasi', display: 'Varanasi', state: 'Uttar Pradesh', type: 'major-city' },
    { name: 'Allahabad', display: 'Prayagraj (Allahabad)', state: 'Uttar Pradesh', type: 'district' },
    { name: 'Meerut', display: 'Meerut', state: 'Uttar Pradesh', type: 'district' },
    { name: 'Noida', display: 'Noida (Gautam Buddh Nagar)', state: 'Uttar Pradesh', type: 'district' },
    { name: 'Ghaziabad', display: 'Ghaziabad', state: 'Uttar Pradesh', type: 'district' },
    { name: 'Bareilly', display: 'Bareilly', state: 'Uttar Pradesh', type: 'district' },
    { name: 'Aligarh', display: 'Aligarh', state: 'Uttar Pradesh', type: 'district' },
    { name: 'Moradabad', display: 'Moradabad', state: 'Uttar Pradesh', type: 'district' },
    { name: 'Gorakhpur', display: 'Gorakhpur', state: 'Uttar Pradesh', type: 'district' },
    { name: 'Mathura', display: 'Mathura', state: 'Uttar Pradesh', type: 'district' },
    { name: 'Jhansi', display: 'Jhansi', state: 'Uttar Pradesh', type: 'district' },

    // ── Uttarakhand ─────────────────────────────
    { name: 'Dehradun', display: 'Dehradun (Capital)', state: 'Uttarakhand', type: 'state-capital' },
    { name: 'Haridwar', display: 'Haridwar', state: 'Uttarakhand', type: 'district' },
    { name: 'Nainital', display: 'Nainital', state: 'Uttarakhand', type: 'district' },
    { name: 'Rishikesh', display: 'Rishikesh', state: 'Uttarakhand', type: 'district' },

    // ── West Bengal ─────────────────────────────
    { name: 'Kolkata', display: 'Kolkata (Capital)', state: 'West Bengal', type: 'state-capital' },
    { name: 'Asansol', display: 'Asansol', state: 'West Bengal', type: 'major-city' },
    { name: 'Siliguri', display: 'Siliguri', state: 'West Bengal', type: 'major-city' },
    { name: 'Durgapur', display: 'Durgapur', state: 'West Bengal', type: 'district' },
    { name: 'Bardhaman', display: 'Bardhaman', state: 'West Bengal', type: 'district' },
    { name: 'Howrah', display: 'Howrah', state: 'West Bengal', type: 'district' },
    { name: 'Malda', display: 'Malda', state: 'West Bengal', type: 'district' },
    { name: 'Darjeeling', display: 'Darjeeling', state: 'West Bengal', type: 'district' },

    // ── Union Territories ───────────────────────
    { name: 'New Delhi', display: 'New Delhi (NCT)', state: 'Delhi', type: 'state-capital' },
    { name: 'Port Blair', display: 'Port Blair', state: 'Andaman & Nicobar', type: 'state-capital' },
    { name: 'Chandigarh', display: 'Chandigarh (UT)', state: 'Chandigarh', type: 'state-capital' },
    { name: 'Daman', display: 'Daman', state: 'Dadra & Nagar Haveli and Daman & Diu', type: 'state-capital' },
    { name: 'Kavaratti', display: 'Kavaratti', state: 'Lakshadweep', type: 'state-capital' },
    { name: 'Puducherry', display: 'Puducherry', state: 'Puducherry', type: 'state-capital' },
    { name: 'Leh', display: 'Leh', state: 'Ladakh', type: 'state-capital' },
    { name: 'Srinagar', display: 'Srinagar', state: 'Jammu & Kashmir', type: 'state-capital' },
    { name: 'Jammu', display: 'Jammu', state: 'Jammu & Kashmir', type: 'major-city' },
];

/** Get unique list of all states */
export const INDIA_STATES = [...new Set(INDIA_LOCATIONS.map(l => l.state))].sort();

/** Search locations by query (matches name, display, or state) */
export function searchLocations(query: string): IndiaLocation[] {
    if (!query.trim()) return [];
    const q = query.toLowerCase().trim();
    return INDIA_LOCATIONS
        .filter(l =>
            l.name.toLowerCase().includes(q) ||
            l.display.toLowerCase().includes(q) ||
            l.state.toLowerCase().includes(q)
        )
        .slice(0, 10); // max 10 suggestions
}
