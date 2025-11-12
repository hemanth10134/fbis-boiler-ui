import React, { useState, useEffect } from 'react';

// --- Helper Components for Modal ---
const Spinner: React.FC = () => (
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
);

const Checkmark: React.FC = () => (
    <svg className="h-16 w-16 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
);

// --- Form Input Components ---
const InputField: React.FC<{ label: string; name: string; required?: boolean; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; className?: string, type?: string, placeholder?: string, disabled?: boolean }> = ({ label, name, required, value, onChange, className = 'w-full', type = 'text', placeholder, disabled }) => (
    <div className="relative">
        <label className="block text-gray-700 text-sm font-medium mb-1" htmlFor={name}>
            {label}{required && <span className="text-red-500 ml-1">*</span>}
        </label>
        <input id={name} type={type} name={name} value={value} onChange={onChange} placeholder={placeholder} disabled={disabled} className={`${className} bg-white text-gray-900 border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition shadow-sm disabled:bg-gray-100 disabled:cursor-not-allowed`} />
    </div>
);

const SelectField: React.FC<{ label: string; name: string; required?: boolean; value: string; onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void; children: React.ReactNode; className?: string, disabled?: boolean }> = ({ label, name, required, value, onChange, children, className = 'w-full', disabled }) => (
    <div>
        <label className="block text-gray-700 text-sm font-medium mb-1" htmlFor={name}>
            {label}{required && <span className="text-red-500 ml-1">*</span>}
        </label>
        <select id={name} name={name} value={value} onChange={onChange} disabled={disabled} className={`${className} bg-white text-gray-900 border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition shadow-sm disabled:bg-gray-100 disabled:cursor-not-allowed`}>
            {children}
        </select>
    </div>
);

const FileInput: React.FC<{ label: string; description: string; name: string; onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void; fileName: string; disabled?: boolean; }> = ({ label, description, name, onFileChange, fileName, disabled }) => (
    <div className={`border-2 border-dashed border-gray-300 rounded-lg p-4 text-center transition-colors ${disabled ? 'bg-gray-200 opacity-70 cursor-not-allowed' : 'hover:border-blue-500 bg-gray-50'}`}>
        <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-10 w-10 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" /></svg>
        <p className="font-semibold text-gray-700 mt-2">{label}</p>
        <p className="text-xs text-gray-500 mb-2">{description}</p>
        <label className={`cursor-pointer bg-white border border-gray-400 text-gray-700 text-sm font-medium py-1 px-3 rounded-md transition-all ${disabled ? 'cursor-not-allowed bg-gray-300' : 'hover:bg-gray-100'}`}>
            <span>Choose File</span>
            <input type="file" name={name} className="hidden" onChange={onFileChange} disabled={disabled} />
        </label>
        {fileName ? (
            <p className="text-xs text-green-600 font-medium mt-2 truncate" title={fileName}>
                {fileName}
            </p>
        ) : (
             <p className="text-xs text-gray-400 mt-2">No file chosen</p>
        )}
    </div>
);


const PaymentModal: React.FC<{
    status: 'confirmPayment' | 'processingPayment' | 'paymentSuccess' | 'submittingApplication' | 'submitSuccess';
    onClose: () => void;
    onConfirmPayment: () => void;
}> = ({ status, onClose, onConfirmPayment }) => {
    let content;
    switch (status) {
        case 'confirmPayment':
            content = (
                <>
                    <h2 className="text-2xl font-bold mb-2">Confirm Payment</h2>
                    <p className="text-gray-200 mb-4">Please confirm the application fee payment.</p>
                    <div className="bg-white/10 p-4 rounded-lg mb-6">
                        <span className="text-lg text-gray-300">Amount to Pay:</span>
                        <span className="text-3xl font-bold ml-2 text-white">₹500</span>
                    </div>
                    <button onClick={onConfirmPayment} className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-8 rounded-lg transition-transform transform hover:scale-105">
                        Pay Now
                    </button>
                </>
            );
            break;
        case 'processingPayment':
            content = (
                <>
                    <Spinner />
                    <p className="mt-4 text-lg">Processing payment...</p>
                </>
            );
            break;
        case 'paymentSuccess':
             content = (
                <>
                    <Checkmark />
                    <p className="mt-4 text-2xl font-bold">Payment Successful!</p>
                    <p className="text-sm">You can now submit your application.</p>
                    <button onClick={onClose} className="mt-4 bg-white/20 hover:bg-white/30 text-white font-bold py-2 px-6 rounded-lg text-sm">
                        Close
                    </button>
                </>
            );
            break;
        case 'submittingApplication':
            content = (
                <>
                    <Spinner />
                    <p className="mt-4 text-lg">Submitting application...</p>
                </>
            );
            break;
        case 'submitSuccess':
            content = (
                <>
                    <Checkmark />
                    <p className="mt-4 text-2xl font-bold">Application Submitted!</p>
                    <p className="text-sm">You will now be redirected to the dashboard.</p>
                </>
            );
            break;
        default:
            content = null;
    }

    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
            <div className="text-white text-center flex flex-col items-center p-4">
                {content}
            </div>
        </div>
    );
};


interface BoilerApplicationPageProps {
  onApplicationSubmit: () => void;
}

const BoilerApplicationPage: React.FC<BoilerApplicationPageProps> = ({ onApplicationSubmit }) => {
    const [formState, setFormState] = useState({
        ownerName: '', factoryName: '', address1: '', address2: '', district: '', taluk: '', post: '', pincode: '',
        landline: '', email: '', mobile: '', boilerRating: '', rs: '500', rupeesInWords: 'Five Hundred Rupees Only', boilerMakerNumber: '', typeOfBoiler: '',
        heatingSurface: '', boilerPurpose: '', nearestRailwayStation: '', distanceFromStation: '', workOfFactory: '',
        workingSeason: 'Constant', boilerUsedFor: '', spareBoiler: 'Yes', feedWaterNature: '', fuelUsed: 'Gas',
    });

    const [fileNames, setFileNames] = useState({
      formXVII: '', formIVA: '', formIIIA: '', formIIIC: '',
    });
    
    const [modalState, setModalState] = useState<'closed' | 'confirmPayment' | 'processingPayment' | 'paymentSuccess' | 'submittingApplication' | 'submitSuccess'>('closed');
    const [isPaid, setIsPaid] = useState(false);

    useEffect(() => {
        let timer: ReturnType<typeof setTimeout>;
        if (modalState === 'processingPayment') {
            timer = setTimeout(() => {
                setIsPaid(true);
                setModalState('paymentSuccess');
            }, 2000);
        } else if (modalState === 'submittingApplication') {
            timer = setTimeout(() => setModalState('submitSuccess'), 2000);
        } else if (modalState === 'submitSuccess') {
            timer = setTimeout(() => {
                setModalState('closed');
                onApplicationSubmit();
            }, 2500);
        }
        return () => clearTimeout(timer);
    }, [modalState, onApplicationSubmit]);


    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, files } = e.target;
        if (files && files.length > 0) {
            setFileNames(prev => ({ ...prev, [name]: files[0].name }));
        }
    };

    const handleChange = <T extends HTMLInputElement | HTMLSelectElement>(e: React.ChangeEvent<T>) => {
        const { name, value } = e.target;
        setFormState(prevState => ({ ...prevState, [name]: value }));
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => handleChange(e);
    const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => handleChange(e);

    const handleFormSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (isPaid) {
          setModalState('submittingApplication');
      } else {
          setModalState('confirmPayment');
      }
    }

    const handleConfirmPayment = () => {
        setModalState('processingPayment');
    };

    return (
        <div className="p-4 sm:p-8 bg-gray-100">
            {modalState !== 'closed' && (
                <PaymentModal 
                    status={modalState} 
                    onClose={() => setModalState('closed')} 
                    onConfirmPayment={handleConfirmPayment}
                />
            )}
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-10">
                    <h1 className="text-3xl font-bold text-gray-800">New Boiler Registration</h1>
                    <p className="text-gray-500 mt-2">Please fill out the form carefully. All fields marked with <span className="text-red-500">*</span> are mandatory.</p>
                </div>

                <form onSubmit={handleFormSubmit}>
                    {/* Section 1: Owner & Factory Details */}
                    <section style={{ animationDelay: '100ms' }} className="bg-white p-6 rounded-lg shadow-lg mb-8 animate-fade-in-up border-t-4 border-blue-500">
                        <h2 className="text-xl font-bold text-gray-800 mb-6 border-b pb-3">1. Owner & Factory Details</h2>
                        <div className="grid md:grid-cols-2 gap-6">
                            <InputField label="Full name of the Owner" name="ownerName" required value={formState.ownerName} onChange={handleInputChange} disabled={isPaid} />
                            <InputField label="Name of the Factory" name="factoryName" required value={formState.factoryName} onChange={handleInputChange} disabled={isPaid} />
                            <InputField label="Work of Factory" name="workOfFactory" required value={formState.workOfFactory} onChange={handleInputChange} disabled={isPaid} />
                            <InputField label="Boiler is Used for" name="boilerUsedFor" required value={formState.boilerUsedFor} onChange={handleInputChange} disabled={isPaid} />
                        </div>
                    </section>
                    
                    {/* Section 2: Factory Address & Contact */}
                    <section style={{ animationDelay: '200ms' }} className="bg-white p-6 rounded-lg shadow-lg mb-8 animate-fade-in-up border-t-4 border-teal-500">
                        <h2 className="text-xl font-bold text-gray-800 mb-6 border-b pb-3">2. Factory Address & Contact</h2>
                        <div className="grid md:grid-cols-2 gap-6">
                             <InputField label="Address Line 1" name="address1" required value={formState.address1} onChange={handleInputChange} disabled={isPaid} />
                            <InputField label="Address Line 2" name="address2" value={formState.address2} onChange={handleInputChange} disabled={isPaid} />
                            <InputField label="Post" name="post" required value={formState.post} onChange={handleInputChange} disabled={isPaid} />
                            <InputField label="Pincode" name="pincode" required value={formState.pincode} onChange={handleInputChange} disabled={isPaid} />
                            <SelectField label="District" name="district" required value={formState.district} onChange={handleSelectChange} disabled={isPaid}><option value="">Select District</option><option>Bangalore</option><option>Mysore</option></SelectField>
                            <SelectField label="Taluk" name="taluk" required value={formState.taluk} onChange={handleSelectChange} disabled={isPaid}><option value="">Select Taluk</option></SelectField>
                            <InputField label="Email" name="email" required value={formState.email} onChange={handleInputChange} type="email" disabled={isPaid} />
                            <InputField label="Mobile No" name="mobile" required value={formState.mobile} onChange={handleInputChange} disabled={isPaid} />
                            <InputField label="Landline" name="landline" value={formState.landline} onChange={handleInputChange} disabled={isPaid} />
                        </div>
                    </section>
                    
                    {/* Section 3: Boiler Specifications */}
                    <section style={{ animationDelay: '300ms' }} className="bg-white p-6 rounded-lg shadow-lg mb-8 animate-fade-in-up border-t-4 border-purple-500">
                        <h2 className="text-xl font-bold text-gray-800 mb-6 border-b pb-3">3. Boiler Specifications & Fees</h2>
                        <div className="grid md:grid-cols-2 gap-6">
                            <InputField label="Boiler Maker Number" name="boilerMakerNumber" required value={formState.boilerMakerNumber} onChange={handleInputChange} disabled={isPaid} />
                            <InputField label="Type of Boiler" name="typeOfBoiler" required value={formState.typeOfBoiler} onChange={handleInputChange} disabled={isPaid} />
                            <InputField label="Heating Surface (sq. m)" name="heatingSurface" required value={formState.heatingSurface} onChange={handleInputChange} disabled={isPaid} />
                            <SelectField label="Boiler Purpose" name="boilerPurpose" required value={formState.boilerPurpose} onChange={handleSelectChange} disabled={isPaid}><option value="">Select Purpose</option><option>Power Generation</option><option>Process Heat</option></SelectField>
                            <SelectField label="Boiler Rating" name="boilerRating" required value={formState.boilerRating} onChange={handleSelectChange} disabled={isPaid}><option value="">Select Rating</option></SelectField>
                            <InputField label="Fees (Rs)" name="rs" required value={formState.rs} onChange={handleInputChange} disabled={true} />
                            <InputField label="Fees (in words)" name="rupeesInWords" value={formState.rupeesInWords} onChange={handleInputChange} disabled={true} />
                            <SelectField label="Working Season" name="workingSeason" value={formState.workingSeason} onChange={handleSelectChange} disabled={isPaid}><option>Constant</option><option>Seasonal</option></SelectField>
                            <SelectField label="Is Boiler relieved by spare Boiler" name="spareBoiler" value={formState.spareBoiler} onChange={handleSelectChange} disabled={isPaid}><option>Yes</option><option>No</option></SelectField>
                            <InputField label="Nature of feed water" name="feedWaterNature" required value={formState.feedWaterNature} onChange={handleInputChange} disabled={isPaid} />
                            <SelectField label="Fuel used" name="fuelUsed" value={formState.fuelUsed} onChange={handleSelectChange} disabled={isPaid}><option>Gas</option><option>Coal</option><option>Oil</option><option>Biomass</option></SelectField>
                            <InputField label="Nearest Railway Station" name="nearestRailwayStation" required value={formState.nearestRailwayStation} onChange={handleInputChange} disabled={isPaid} />
                            <InputField label="Distance from Station (KM)" name="distanceFromStation" required value={formState.distanceFromStation} onChange={handleInputChange} disabled={isPaid} />
                        </div>
                    </section>

                    {/* Section 4: Document Upload */}
                    <section style={{ animationDelay: '400ms' }} className="bg-white p-6 rounded-lg shadow-lg mb-8 animate-fade-in-up border-t-4 border-orange-500">
                        <h2 className="text-xl font-bold text-gray-800 mb-6 border-b pb-3">4. Mandatory Documents</h2>
                        <div className="grid md:grid-cols-2 gap-6">
                           <FileInput name="formXVII" label="Form XVII" description="Certificate of Manufacture and Test" onFileChange={handleFileChange} fileName={fileNames.formXVII} disabled={isPaid} />
                           <FileInput name="formIVA" label="Form IV A" description="Certificate in lieu of Form IV" onFileChange={handleFileChange} fileName={fileNames.formIVA} disabled={isPaid} />
                           <FileInput name="formIIIA" label="Form III A" description="Certificate of Boiler mounting and Fittings" onFileChange={handleFileChange} fileName={fileNames.formIIIA} disabled={isPaid} />
                           <FileInput name="formIIIC" label="Form III C" description="Certificate for Steam Pipes" onFileChange={handleFileChange} fileName={fileNames.formIIIC} disabled={isPaid} />
                        </div>
                    </section>
                    
                    {/* Submission */}
                    <div style={{ animationDelay: '500ms' }} className="mt-10 animate-fade-in-up">
                         <button type="submit" className={`w-full text-white font-bold text-lg py-3 px-4 rounded-lg focus:outline-none focus:ring-4 transition-all duration-300 transform hover:scale-105 shadow-xl ${isPaid ? 'bg-green-600 hover:bg-green-700 focus:ring-green-300' : 'bg-blue-600 hover:bg-blue-700 focus:ring-blue-300'}`}>
                            {isPaid ? 'Submit Application' : 'Proceed to Payment'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default BoilerApplicationPage;