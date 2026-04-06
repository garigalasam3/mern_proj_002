// setup-mongodb.js - Run this ONCE to store credentials in MongoDB

const { MongoClient } = require('mongodb');

// MongoDB Connection String (Free cloud database)
const uri = "mongodb+srv://thotakurahardik_db_user:<db_password>@cluster0.yoh0llo.mongodb.net/?appName=Cluster0";
// ⚠️ Get YOUR connection string from https://cloud.mongodb.com

async function setupDatabase() {
    const client = new MongoClient(uri);
    
    try {
        await client.connect();
        console.log("✅ Connected to MongoDB");
        
        const db = client.db("srms");
        const collection = db.collection("credentials");
        
        // Your login credentials to store
        const credentials = [
            // Student Credentials
            { type: "student", username: "24B11AI426", password: "pass123", name: "John Doe", role: "student" },
            { type: "student", username: "24B11CS101", password: "pass123", name: "Jane Smith", role: "student" },
            
            // Parent Credentials
            { type: "parent", username: "PAR001", password: "parent123", studentName: "John Doe", role: "parent" },
            { type: "parent", username: "PAR002", password: "parent456", studentName: "Jane Smith", role: "parent" },
            
            // Employee Credentials
            { type: "employee", username: "EMP001", password: "emp123", name: "Prof. Ram", role: "employee" }
        ];
        
        // Clear existing data (optional)
        await collection.deleteMany({});
        
        // Insert credentials
        const result = await collection.insertMany(credentials);
        console.log(`✅ Stored ${result.insertedCount} credentials in MongoDB`);
        
        // Display stored credentials
        console.log("\n📋 Stored Credentials:");
        console.log("====================");
        const allCredentials = await collection.find({}).toArray();
        allCredentials.forEach(cred => {
            console.log(`${cred.type.toUpperCase()}: ${cred.username} / ${cred.password}`);
        });
        
    } catch (error) {
        console.error("Error:", error);
    } finally {
        await client.close();
    }
}

setupDatabase();