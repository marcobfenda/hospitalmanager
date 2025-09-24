-- Hospital Management System Database Schema

-- Create users table for authentication
CREATE TABLE users (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    email_verified_at TIMESTAMP NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'doctor', 'receptionist') NOT NULL DEFAULT 'receptionist',
    remember_token VARCHAR(100) NULL,
    created_at TIMESTAMP NULL,
    updated_at TIMESTAMP NULL
);

-- Create patients table
CREATE TABLE patients (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    age INT NOT NULL,
    gender ENUM('male', 'female', 'other') NOT NULL,
    contact VARCHAR(255) NOT NULL,
    medical_history TEXT NULL,
    created_at TIMESTAMP NULL,
    updated_at TIMESTAMP NULL
);

-- Create doctors table
CREATE TABLE doctors (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    specialization VARCHAR(255) NOT NULL,
    contact VARCHAR(255) NOT NULL,
    user_id BIGINT UNSIGNED NULL,
    created_at TIMESTAMP NULL,
    updated_at TIMESTAMP NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Create appointments table
CREATE TABLE appointments (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    patient_id BIGINT UNSIGNED NOT NULL,
    doctor_id BIGINT UNSIGNED NOT NULL,
    appointment_date DATE NOT NULL,
    appointment_time TIME NOT NULL,
    status ENUM('scheduled', 'completed', 'cancelled') NOT NULL DEFAULT 'scheduled',
    notes TEXT NULL,
    created_at TIMESTAMP NULL,
    updated_at TIMESTAMP NULL,
    FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE,
    FOREIGN KEY (doctor_id) REFERENCES doctors(id) ON DELETE CASCADE
);

-- Insert default admin user
INSERT INTO users (name, email, password, role, created_at, updated_at) VALUES
('Admin User', 'admin@hospital.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin', NOW(), NOW());

-- Insert sample receptionist
INSERT INTO users (name, email, password, role, created_at, updated_at) VALUES
('Receptionist', 'receptionist@hospital.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'receptionist', NOW(), NOW());

-- Insert sample doctor user
INSERT INTO users (name, email, password, role, created_at, updated_at) VALUES
('Dr. Smith', 'doctor@hospital.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'doctor', NOW(), NOW());

-- Insert sample doctor
INSERT INTO doctors (name, specialization, contact, user_id, created_at, updated_at) VALUES
('Dr. John Smith', 'Cardiology', '555-0101', 3, NOW(), NOW()),
('Dr. Sarah Johnson', 'Pediatrics', '555-0102', NULL, NOW(), NOW()),
('Dr. Michael Brown', 'Orthopedics', '555-0103', NULL, NOW(), NOW());

-- Insert sample patients
INSERT INTO patients (name, age, gender, contact, medical_history, created_at, updated_at) VALUES
('John Doe', 35, 'male', '555-1001', 'No significant medical history', NOW(), NOW()),
('Jane Smith', 28, 'female', '555-1002', 'Allergic to penicillin', NOW(), NOW()),
('Bob Wilson', 45, 'male', '555-1003', 'Diabetes type 2', NOW(), NOW());

-- Insert sample appointments
INSERT INTO appointments (patient_id, doctor_id, appointment_date, appointment_time, status, notes, created_at, updated_at) VALUES
(1, 1, '2024-01-15', '09:00:00', 'scheduled', 'Regular checkup', NOW(), NOW()),
(2, 2, '2024-01-15', '10:30:00', 'scheduled', 'Child vaccination', NOW(), NOW()),
(3, 3, '2024-01-16', '14:00:00', 'scheduled', 'Knee pain consultation', NOW(), NOW());
