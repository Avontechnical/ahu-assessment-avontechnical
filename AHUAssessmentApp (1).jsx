import React, { useState, useEffect } from 'react';
import { Camera, Download, Save, Trash2, Plus, FileText } from 'lucide-react';

const AHUAssessmentApp = () => {
  const [projectInfo, setProjectInfo] = useState({
    siteName: '',
    ahuReference: '',
    location: '',
    inspector: '',
    date: new Date().toISOString().split('T')[0],
  });

  const [sections, setSections] = useState([
    {
      id: 'filters',
      name: 'Air Filters',
      rating: '',
      comments: '',
      photos: [],
      subchecks: [
        { id: 'filter_type', label: 'Filter Type/Grade', value: '' },
        { id: 'filter_condition', label: 'Physical Condition', value: '' },
        { id: 'filter_cleanliness', label: 'Cleanliness', value: '' },
      ]
    },
    {
      id: 'coils',
      name: 'Heat Exchange Coils',
      rating: '',
      comments: '',
      photos: [],
      subchecks: [
        { id: 'coil_type', label: 'Coil Type', value: '' },
        { id: 'coil_condition', label: 'Physical Condition', value: '' },
        { id: 'coil_cleanliness', label: 'Fin Cleanliness', value: '' },
        { id: 'coil_damage', label: 'Fin Damage', value: '' },
      ]
    },
    {
      id: 'fans',
      name: 'Supply/Extract Fans',
      rating: '',
      comments: '',
      photos: [],
      subchecks: [
        { id: 'fan_type', label: 'Fan Type', value: '' },
        { id: 'fan_condition', label: 'Physical Condition', value: '' },
        { id: 'fan_operation', label: 'Operation', value: '' },
        { id: 'fan_noise', label: 'Noise/Vibration', value: '' },
      ]
    },
    {
      id: 'belts',
      name: 'Drive Belts',
      rating: '',
      comments: '',
      photos: [],
      subchecks: [
        { id: 'belt_condition', label: 'Belt Condition', value: '' },
        { id: 'belt_tension', label: 'Belt Tension', value: '' },
        { id: 'belt_alignment', label: 'Alignment', value: '' },
      ]
    },
    {
      id: 'dampers',
      name: 'Dampers',
      rating: '',
      comments: '',
      photos: [],
      subchecks: [
        { id: 'damper_operation', label: 'Operation', value: '' },
        { id: 'damper_seals', label: 'Seal Condition', value: '' },
        { id: 'damper_actuators', label: 'Actuators', value: '' },
      ]
    },
    {
      id: 'controls',
      name: 'Controls & BMS',
      rating: '',
      comments: '',
      photos: [],
      subchecks: [
        { id: 'control_panel', label: 'Control Panel', value: '' },
        { id: 'bms_connection', label: 'BMS Connection', value: '' },
        { id: 'sensors', label: 'Sensors', value: '' },
      ]
    },
    {
      id: 'cabinet',
      name: 'AHU Cabinet',
      rating: '',
      comments: '',
      photos: [],
      subchecks: [
        { id: 'cabinet_structure', label: 'Structural Integrity', value: '' },
        { id: 'cabinet_insulation', label: 'Insulation', value: '' },
        { id: 'cabinet_seals', label: 'Panel Seals', value: '' },
        { id: 'cabinet_access', label: 'Access Doors', value: '' },
      ]
    },
    {
      id: 'drainage',
      name: 'Drainage & Condensate',
      rating: '',
      comments: '',
      photos: [],
      subchecks: [
        { id: 'drain_traps', label: 'Drain Traps', value: '' },
        { id: 'drain_condition', label: 'Drain Condition', value: '' },
        { id: 'drain_function', label: 'Drainage Function', value: '' },
      ]
    },
    {
      id: 'electrical',
      name: 'Electrical Connections',
      rating: '',
      comments: '',
      photos: [],
      subchecks: [
        { id: 'elec_wiring', label: 'Wiring Condition', value: '' },
        { id: 'elec_terminals', label: 'Terminal Condition', value: '' },
        { id: 'elec_isolation', label: 'Isolation Switch', value: '' },
      ]
    },
  ]);

  const [recommendations, setRecommendations] = useState('');

  // Load saved data on mount
  useEffect(() => {
    const saved = localStorage.getItem('ahuAssessment');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        if (data.projectInfo) setProjectInfo(data.projectInfo);
        if (data.sections) setSections(data.sections);
        if (data.recommendations) setRecommendations(data.recommendations);
      } catch (e) {
        console.error('Error loading saved data:', e);
      }
    }
  }, []);

  // Auto-save data
  const saveData = () => {
    const data = {
      projectInfo,
      sections,
      recommendations,
      lastSaved: new Date().toISOString()
    };
    localStorage.setItem('ahuAssessment', JSON.stringify(data));
    alert('Assessment saved successfully!');
  };

  const updateProjectInfo = (field, value) => {
    setProjectInfo(prev => ({ ...prev, [field]: value }));
  };

  const updateSection = (sectionId, field, value) => {
    setSections(prev => prev.map(section => 
      section.id === sectionId ? { ...section, [field]: value } : section
    ));
  };

  const updateSubcheck = (sectionId, subcheckId, value) => {
    setSections(prev => prev.map(section => {
      if (section.id === sectionId) {
        return {
          ...section,
          subchecks: section.subchecks.map(sub =>
            sub.id === subcheckId ? { ...sub, value } : sub
          )
        };
      }
      return section;
    }));
  };

  const handlePhotoUpload = (sectionId, event) => {
    const files = Array.from(event.target.files);
    
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSections(prev => prev.map(section => {
          if (section.id === sectionId) {
            return {
              ...section,
              photos: [...section.photos, {
                id: Date.now() + Math.random(),
                data: e.target.result,
                name: file.name
              }]
            };
          }
          return section;
        }));
      };
      reader.readAsDataURL(file);
    });
  };

  const removePhoto = (sectionId, photoId) => {
    setSections(prev => prev.map(section => {
      if (section.id === sectionId) {
        return {
          ...section,
          photos: section.photos.filter(photo => photo.id !== photoId)
        };
      }
      return section;
    }));
  };

  const exportData = () => {
    const data = {
      projectInfo,
      sections,
      recommendations,
      exportDate: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `AHU_Assessment_${projectInfo.ahuReference || 'Export'}_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
  };

  const clearAll = () => {
    if (window.confirm('Are you sure you want to clear all data? This cannot be undone.')) {
      localStorage.removeItem('ahuAssessment');
      window.location.reload();
    }
  };

  const generateReport = () => {
    const printWindow = window.open('', '_blank');
    const reportHTML = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>AHU Condition Assessment Report</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 20px; max-width: 1000px; margin: 0 auto; }
          h1 { color: #2563eb; border-bottom: 3px solid #2563eb; padding-bottom: 10px; }
          h2 { color: #1e40af; margin-top: 30px; border-bottom: 2px solid #ddd; padding-bottom: 5px; }
          h3 { color: #374151; margin-top: 20px; }
          .header-info { background: #f3f4f6; padding: 15px; border-radius: 5px; margin-bottom: 20px; }
          .info-row { display: flex; justify-content: space-between; margin: 5px 0; }
          .section { margin: 20px 0; padding: 15px; border: 1px solid #ddd; border-radius: 5px; }
          .rating { font-weight: bold; padding: 5px 10px; border-radius: 3px; display: inline-block; }
          .rating-good { background: #dcfce7; color: #166534; }
          .rating-fair { background: #fef3c7; color: #92400e; }
          .rating-poor { background: #fee2e2; color: #991b1b; }
          .photo-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 10px; margin: 10px 0; }
          .photo { max-width: 100%; border: 1px solid #ddd; border-radius: 3px; }
          .subcheck { margin: 5px 0; padding: 5px; background: #f9fafb; }
          @media print { .no-print { display: none; } }
        </style>
      </head>
      <body>
        <h1>AHU Condition Assessment Report</h1>
        <div class="header-info">
          <div class="info-row"><strong>Site Name:</strong> ${projectInfo.siteName || 'N/A'}</div>
          <div class="info-row"><strong>AHU Reference:</strong> ${projectInfo.ahuReference || 'N/A'}</div>
          <div class="info-row"><strong>Location:</strong> ${projectInfo.location || 'N/A'}</div>
          <div class="info-row"><strong>Inspector:</strong> ${projectInfo.inspector || 'N/A'}</div>
          <div class="info-row"><strong>Date:</strong> ${projectInfo.date || 'N/A'}</div>
        </div>
        
        ${sections.map(section => `
          <div class="section">
            <h2>${section.name}</h2>
            ${section.rating ? `<div class="rating rating-${section.rating.toLowerCase()}">${section.rating}</div>` : ''}
            
            ${section.subchecks && section.subchecks.length > 0 ? `
              <h3>Inspection Details:</h3>
              ${section.subchecks.map(sub => `
                <div class="subcheck">
                  <strong>${sub.label}:</strong> ${sub.value || 'Not assessed'}
                </div>
              `).join('')}
            ` : ''}
            
            ${section.comments ? `
              <h3>Comments:</h3>
              <p>${section.comments}</p>
            ` : ''}
            
            ${section.photos && section.photos.length > 0 ? `
              <h3>Photos (${section.photos.length}):</h3>
              <div class="photo-grid">
                ${section.photos.map(photo => `
                  <img src="${photo.data}" class="photo" alt="${photo.name}" />
                `).join('')}
              </div>
            ` : ''}
          </div>
        `).join('')}
        
        ${recommendations ? `
          <div class="section">
            <h2>Recommendations & Actions</h2>
            <p>${recommendations}</p>
          </div>
        ` : ''}
        
        <div style="margin-top: 40px; padding-top: 20px; border-top: 2px solid #ddd; text-align: center; color: #6b7280;">
          Report generated on ${new Date().toLocaleString()}
        </div>
        
        <button class="no-print" onclick="window.print()" style="margin: 20px auto; display: block; padding: 10px 20px; background: #2563eb; color: white; border: none; border-radius: 5px; cursor: pointer;">Print Report</button>
      </body>
      </html>
    `;
    printWindow.document.write(reportHTML);
    printWindow.document.close();
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <div style={{ background: 'linear-gradient(135deg, #2563eb 0%, #1e40af 100%)', color: 'white', padding: '30px', borderRadius: '10px', marginBottom: '30px' }}>
        <h1 style={{ margin: '0 0 10px 0', fontSize: '28px' }}>AHU Condition Assessment</h1>
        <p style={{ margin: 0, opacity: 0.9 }}>Comprehensive Air Handling Unit Inspection Tool</p>
      </div>

      {/* Project Information */}
      <div style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', marginBottom: '20px' }}>
        <h2 style={{ marginTop: 0, color: '#1e40af' }}>Project Information</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '15px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500', color: '#374151' }}>Site Name</label>
            <input
              type="text"
              value={projectInfo.siteName}
              onChange={(e) => updateProjectInfo('siteName', e.target.value)}
              style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '14px' }}
              placeholder="Enter site name"
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500', color: '#374151' }}>AHU Reference</label>
            <input
              type="text"
              value={projectInfo.ahuReference}
              onChange={(e) => updateProjectInfo('ahuReference', e.target.value)}
              style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '14px' }}
              placeholder="e.g., AHU-01"
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500', color: '#374151' }}>Location</label>
            <input
              type="text"
              value={projectInfo.location}
              onChange={(e) => updateProjectInfo('location', e.target.value)}
              style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '14px' }}
              placeholder="e.g., Roof Plant Room"
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500', color: '#374151' }}>Inspector</label>
            <input
              type="text"
              value={projectInfo.inspector}
              onChange={(e) => updateProjectInfo('inspector', e.target.value)}
              style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '14px' }}
              placeholder="Your name"
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500', color: '#374151' }}>Date</label>
            <input
              type="date"
              value={projectInfo.date}
              onChange={(e) => updateProjectInfo('date', e.target.value)}
              style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '14px' }}
            />
          </div>
        </div>
      </div>

      {/* Assessment Sections */}
      {sections.map(section => (
        <div key={section.id} style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', marginBottom: '20px' }}>
          <h2 style={{ marginTop: 0, color: '#1e40af', borderBottom: '2px solid #e5e7eb', paddingBottom: '10px' }}>
            {section.name}
          </h2>
          
          {/* Rating */}
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#374151' }}>Overall Rating</label>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {['Good', 'Fair', 'Poor', 'N/A'].map(rating => (
                <button
                  key={rating}
                  onClick={() => updateSection(section.id, 'rating', rating)}
                  style={{
                    padding: '8px 16px',
                    border: section.rating === rating ? '2px solid #2563eb' : '1px solid #d1d5db',
                    borderRadius: '4px',
                    background: section.rating === rating ? '#eff6ff' : 'white',
                    cursor: 'pointer',
                    fontWeight: section.rating === rating ? '600' : '400',
                    color: section.rating === rating ? '#2563eb' : '#374151'
                  }}
                >
                  {rating}
                </button>
              ))}
            </div>
          </div>

          {/* Subchecks */}
          {section.subchecks && section.subchecks.length > 0 && (
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#374151' }}>Inspection Details</label>
              <div style={{ display: 'grid', gap: '10px' }}>
                {section.subchecks.map(subcheck => (
                  <div key={subcheck.id} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <label style={{ minWidth: '180px', fontSize: '14px', color: '#6b7280' }}>{subcheck.label}:</label>
                    <input
                      type="text"
                      value={subcheck.value}
                      onChange={(e) => updateSubcheck(section.id, subcheck.id, e.target.value)}
                      style={{ flex: 1, padding: '6px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '14px' }}
                      placeholder="Enter details"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {/* Comments */}
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#374151' }}>Comments & Observations</label>
            <textarea
              value={section.comments}
              onChange={(e) => updateSection(section.id, 'comments', e.target.value)}
              style={{ width: '100%', minHeight: '80px', padding: '8px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '14px', fontFamily: 'inherit' }}
              placeholder="Enter detailed comments, observations, or issues found..."
            />
          </div>
          
          {/* Photos */}
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#374151' }}>
              Photos ({section.photos.length})
            </label>
            <div style={{ marginBottom: '10px' }}>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 16px', background: '#2563eb', color: 'white', borderRadius: '4px', cursor: 'pointer' }}>
                <Camera size={18} />
                Add Photos
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) => handlePhotoUpload(section.id, e)}
                  style={{ display: 'none' }}
                />
              </label>
            </div>
            
            {section.photos.length > 0 && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '10px' }}>
                {section.photos.map(photo => (
                  <div key={photo.id} style={{ position: 'relative', border: '1px solid #d1d5db', borderRadius: '4px', overflow: 'hidden' }}>
                    <img src={photo.data} alt={photo.name} style={{ width: '100%', height: '150px', objectFit: 'cover' }} />
                    <button
                      onClick={() => removePhoto(section.id, photo.id)}
                      style={{ position: 'absolute', top: '5px', right: '5px', background: 'rgba(220, 38, 38, 0.9)', color: 'white', border: 'none', borderRadius: '3px', padding: '4px', cursor: 'pointer' }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      ))}

      {/* Recommendations */}
      <div style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', marginBottom: '20px' }}>
        <h2 style={{ marginTop: 0, color: '#1e40af' }}>Recommendations & Actions Required</h2>
        <textarea
          value={recommendations}
          onChange={(e) => setRecommendations(e.target.value)}
          style={{ width: '100%', minHeight: '120px', padding: '8px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '14px', fontFamily: 'inherit' }}
          placeholder="List any recommendations, required actions, or follow-up work..."
        />
      </div>

      {/* Action Buttons */}
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center', padding: '20px 0' }}>
        <button
          onClick={saveData}
          style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 24px', background: '#10b981', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '500' }}
        >
          <Save size={18} />
          Save Progress
        </button>
        <button
          onClick={generateReport}
          style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 24px', background: '#2563eb', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '500' }}
        >
          <FileText size={18} />
          Generate Report
        </button>
        <button
          onClick={exportData}
          style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 24px', background: '#7c3aed', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '500' }}
        >
          <Download size={18} />
          Export Data
        </button>
        <button
          onClick={clearAll}
          style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 24px', background: '#dc2626', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '500' }}
        >
          <Trash2 size={18} />
          Clear All
        </button>
      </div>

      <div style={{ textAlign: 'center', color: '#6b7280', fontSize: '14px', padding: '20px' }}>
        <p>Data is automatically saved to your browser's local storage</p>
      </div>
    </div>
  );
};

export default AHUAssessmentApp;