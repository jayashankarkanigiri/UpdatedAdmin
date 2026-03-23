import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
// import "./owners.css";

const owners = [
    {
        id: 1,
        initials: "JW",
        name: "James Wilson",
        phone: "+1 555-0101",
        email: "james@email.com",
        properties: 5,
        status: "Active",
        idProof: "Passport_JW.pdf",
        propertyProof: "Title_Deed_Apt4.pdf",
        photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=James",
        propertyDetails: [
            { name: "Sunrise Apartments", address: "123 Main St, NY", rent: "$1,200", tenants: 2 },
            { name: "Downtown Loft", address: "45 Broadway, NY", rent: "$2,800", tenants: 1 }
        ]
    },
    {
        id: 2,
        initials: "EZ",
        name: "Emily Zhang",
        phone: "+1 555-0102",
        email: "emily@email.com",
        properties: 3,
        status: "Pending",
        idProof: "ID_Card_EZ.jpg",
        propertyProof: "Lease_Agreement_Beach.pdf",
        photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily",
        propertyDetails: [
            { name: "Ocean View Villa", address: "88 Beach Rd, CA", rent: "$4,500", tenants: 1 }
        ]
    },
    {
        id: 3,
        initials: "RC",
        name: "Robert Chen",
        phone: "+1 555-0103",
        email: "robert@email.com",
        properties: 8,
        status: "Active",
        idProof: "Driving_License_RC.pdf",
        propertyProof: "Property_Tax_2023.pdf",
        photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Robert",
        propertyDetails: [
            { name: "Metro Loft", address: "200 City Center, TX", rent: "$1,800", tenants: 1 }
        ]
    },
    {
        id: 4,
        initials: "LP",
        name: "Lisa Park",
        phone: "+1 555-0104",
        email: "lisa@email.com",
        properties: 2,
        status: "Suspended",
        idProof: "ID_Lisa_P.png",
        propertyProof: "Mortgage_Stmt_Lisa.pdf",
        photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa",
        propertyDetails: [
            { name: "Green Residency", address: "45 Park Avenue, WA", rent: "$950", tenants: 1 }
        ]
    }
];

function Owners({ onLogout }) {

    const [selectedOwner, setSelectedOwner] = useState(null);
    const [showVerification, setShowVerification] = useState(false);

    const closeModal = () => {
        setSelectedOwner(null);
        setShowVerification(false);
    };

    return (
        <div className="dashboard">
            <Sidebar />

            <div className="main" style={{ padding: 0 }}>
                <Header onLogout={onLogout} />

                <div className="owners-container" style={{ padding: "30px" }}>

                    <div className="owners-header">
                        <div>
                            <h2 style={{ color: "#4c1d95" }}>Owners</h2>
                            <p style={{ color: "#6b7280" }}>Manage property owners</p>
                        </div>

                        <button className="add-owner">+ Add Owner</button>
                    </div>

                    <table className="owners-table">
                        <thead>
                            <tr>
                                <th>Owner</th>
                                <th>Phone</th>
                                <th>Email</th>
                                <th>Properties</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {owners.map((owner) => (
                                <tr key={owner.id}>
                                    <td className="owner-cell">
                                        <div className="avatar">{owner.initials}</div>
                                        {owner.name}
                                    </td>

                                    <td>{owner.phone}</td>
                                    <td>{owner.email}</td>
                                    <td>{owner.properties}</td>

                                    <td>
                                        <span className={`status ${owner.status.toLowerCase()}`}>
                                            {owner.status}
                                        </span>
                                    </td>

                                    <td>
                                        <button className="edit">Edit</button>
                                        <button className="approve">Approve</button>
                                        <button className="suspend">Suspend</button>
                                        <button className="view-btn" onClick={() => setSelectedOwner(owner)}>View</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>

                    </table>

                </div>

                {selectedOwner && (
                    <div className="modal-overlay" onClick={closeModal}>
                        <div className="modal-content" style={{ maxWidth: showVerification ? "1000px" : "800px", minHeight: '600px' }} onClick={(e) => e.stopPropagation()}>
                            
                            <div className="modal-header">
                                <h2>{showVerification ? "Verification Details" : "Owner Details"}</h2>
                                <button className="close-btn" onClick={closeModal}>&times;</button>
                            </div>

                            <div className="modal-body">
                                {!showVerification ? (
                                    <>
                                        <div 
                                            className="owner-profile-card" 
                                            style={{ cursor: 'default' }}
                                        >
                                            <div className="avatar-large">{selectedOwner.initials}</div>
                                            <div>
                                                <h3 style={{ margin: "0 0 5px 0", color: "#4c1d95" }}>{selectedOwner.name}</h3>
                                                <p style={{ margin: 0, color: "#6b7280", fontSize: "14px" }}>{selectedOwner.email} • {selectedOwner.phone}</p>
                                                <span className={`status ${selectedOwner.status.toLowerCase()}`} style={{ display: 'inline-block', marginTop: '10px' }}>
                                                    {selectedOwner.status}
                                                </span>
                                            </div>
                                        </div>

                                        <div style={{ marginTop: "25px" }}>
                                            <div style={{ borderBottom: "1px solid #eee", paddingBottom: "10px", marginBottom: "15px" }}>
                                                <h4 style={{ color: "#4c1d95", margin: 0 }}>
                                                    Properties Owned ({selectedOwner.properties})
                                                </h4>
                                            </div>

                                            {selectedOwner.propertyDetails && selectedOwner.propertyDetails.length > 0 ? (
                                                <div className="properties-list">
                                                    {selectedOwner.propertyDetails.map((prop, idx) => (
                                                        <div 
                                                            key={idx} 
                                                            className="property-card" 
                                                            onClick={() => setShowVerification(true)} 
                                                            style={{ cursor: 'pointer', position: 'relative' }}
                                                            title="Click to view tenant verification"
                                                        >
                                                            <div style={{ fontWeight: '600', color: '#5a32d6', marginBottom: '5px' }}>{prop.name}</div>
                                                            <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '8px' }}>{prop.address}</div>
                                                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                                                                <span><strong style={{color: '#4b5563'}}>Rent:</strong> {prop.rent}</span>
                                                                <span><strong style={{color: '#4b5563'}}>Tenants:</strong> {prop.tenants}</span>
                                                            </div>
                                                            <div style={{ textAlign: 'right', marginTop: '10px', fontSize: '11px', color: '#6b5cff', fontWeight: 'bold' }}>
                                                                View Verification Details →
                                                            </div>
                                                        </div>
                                                    ))}
                                                    
                                                    {selectedOwner.properties > selectedOwner.propertyDetails.length && (
                                                        <div style={{ textAlign: "center", color: "#9ca3af", fontStyle: "italic", fontSize: "13px", marginTop: "10px" }}>
                                                            + {selectedOwner.properties - selectedOwner.propertyDetails.length} more properties not listed.
                                                        </div>
                                                    )}
                                                </div>
                                            ) : (
                                                <p style={{ color: "#9ca3af", fontSize: "14px" }}>No detailed property data available.</p>
                                            )}
                                        </div>
                                    </>
                                ) : (
                                    <div className="verification-details">
                                        <button 
                                            onClick={() => setShowVerification(false)} 
                                            style={{ background: 'none', border: 'none', color: '#6b5cff', fontWeight: 'bold', cursor: 'pointer', marginBottom: '15px', padding: 0 }}
                                        >
                                            ← Back to Summary
                                        </button>
                                        
                                        <div style={{ display: 'flex', gap: '25px', alignItems: 'flex-start' }}>
                                            <div style={{ flex: 1 }}>
                                                <div style={{ marginBottom: '15px' }}>
                                                    <label style={{ display: 'block', fontSize: '12px', color: '#9ca3af', fontWeight: 'bold', textTransform: 'uppercase' }}>Owner Name</label>
                                                    <p style={{ margin: '5px 0', fontSize: '16px', fontWeight: '600', color: '#1f2937' }}>{selectedOwner.name}</p>
                                                </div>

                                                <div style={{ marginBottom: '15px' }}>
                                                    <label style={{ display: 'block', fontSize: '12px', color: '#9ca3af', fontWeight: 'bold', textTransform: 'uppercase' }}>Email Address</label>
                                                    <p style={{ margin: '5px 0', fontSize: '15px', color: '#4b5563' }}>{selectedOwner.email}</p>
                                                </div>

                                                <div style={{ marginBottom: '15px' }}>
                                                    <label style={{ display: 'block', fontSize: '12px', color: '#9ca3af', fontWeight: 'bold', textTransform: 'uppercase' }}>Phone Number</label>
                                                    <p style={{ margin: '5px 0', fontSize: '15px', color: '#4b5563' }}>{selectedOwner.phone}</p>
                                                </div>

                                                <div style={{ marginBottom: '15px' }}>
                                                    <label style={{ display: 'block', fontSize: '12px', color: '#9ca3af', fontWeight: 'bold', textTransform: 'uppercase' }}>ID Proof</label>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#6b5cff', marginTop: '5px', cursor: 'pointer' }}>
                                                        <span style={{ fontSize: '18px' }}>📄</span>
                                                        <span style={{ textDecoration: 'underline', fontSize: '14px' }}>{selectedOwner.idProof}</span>
                                                    </div>
                                                </div>

                                                <div style={{ marginBottom: '15px' }}>
                                                    <label style={{ display: 'block', fontSize: '12px', color: '#9ca3af', fontWeight: 'bold', textTransform: 'uppercase' }}>Property Proof</label>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#6b5cff', marginTop: '5px', cursor: 'pointer' }}>
                                                        <span style={{ fontSize: '18px' }}>📜</span>
                                                        <span style={{ textDecoration: 'underline', fontSize: '14px' }}>{selectedOwner.propertyProof}</span>
                                                    </div>
                                                </div>
                                            </div>

                                            <div style={{ width: '180px' }}>
                                                <label style={{ display: 'block', fontSize: '12px', color: '#9ca3af', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '10px' }}>Uploaded Photo</label>
                                                <div style={{ width: '100%', aspectRatio: '1/1', background: '#f3f4f6', borderRadius: '12px', overflow: 'hidden', border: '2px solid #e5e7eb' }}>
                                                    <img src={selectedOwner.photo} alt={selectedOwner.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                                </div>
                                                <div style={{ textAlign: 'center', marginTop: '10px' }}>
                                                    <span className={`status ${selectedOwner.status.toLowerCase()}`} style={{ fontSize: '11px' }}>
                                                        {selectedOwner.status} Verified
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="modal-footer">
                                <button className="modal-close-btn" onClick={closeModal}>Close</button>
                                <button className="modal-contact-btn">Message Owner</button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Owners;