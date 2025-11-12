import React, { useState } from 'react';
import type { Page } from '../App';

const Dropdown: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div 
            className="relative h-full"
            onMouseEnter={() => setIsOpen(true)}
            onMouseLeave={() => setIsOpen(false)}
        >
            <button className="flex items-center text-white px-4 py-2 h-full text-sm font-medium">
                <span>{title}</span>
                <svg className="w-4 h-4 ml-1 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" fillRule="evenodd"></path></svg>
            </button>
            {isOpen && (
                <div className="absolute left-0 mt-0 w-max bg-white rounded-b-md shadow-lg z-20 animate-fade-in-down">
                    <div className="py-1">
                        {children}
                    </div>
                </div>
            )}
        </div>
    );
};

const DropdownItem: React.FC<{ label: string; onClick: () => void }> = ({ label, onClick }) => (
    <a href="#" onClick={(e) => { e.preventDefault(); onClick(); }} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">{label}</a>
);

interface HeaderProps {
    onLogout: () => void;
    onNavigate: (page: Page) => void;
    currentPage: Page;
}

export const Header: React.FC<HeaderProps> = ({ onLogout, onNavigate }) => {

    return (
        <header className="shadow-md">
            {/* Top Banner */}
            <div 
                className="bg-cover bg-center border-b-2 border-gray-200" 
                style={{backgroundImage: "url('https://karnatakajudiciary.kar.nic.in/hck_website/assets/images/bg_hck.jpg')"}}
            >
                <div className="bg-white bg-opacity-80 backdrop-blur-sm">
                    <div className="container mx-auto px-4 py-3 flex justify-between items-center">
                        <div className="flex items-center space-x-3">
                            <img 
                                src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Logo_of_Karnataka.svg/80px-Logo_of_Karnataka.svg.png" 
                                alt="Karnataka Logo" 
                                className="h-16"
                            />
                            <div>
                                <p className="text-sm font-semibold text-gray-700">Government of Karnataka</p>
                                <h1 className="text-lg font-bold" style={{color: '#003366'}}>Department of Factories, Boilers, Industrial Safety & Health</h1>
                            </div>
                        </div>
                        <div className="flex items-center space-x-6">
                             <img 
                                src="http://www.karunadu.gov.in/pages/assets/images/sast-logo.png" 
                                alt="Healthy Karnataka Logo" 
                                className="h-16"
                            />
                            <div className="text-right">
                                <p className="text-sm text-gray-600">Welcome <strong>demo</strong></p>
                                <div className="flex items-center">
                                    <a 
                                        href="#" 
                                        onClick={(e) => { e.preventDefault(); onLogout(); }}
                                        className="text-sm text-blue-800 font-semibold hover:underline"
                                    >
                                        Log out
                                    </a>
                                    <div className="w-5 h-4 ml-1 flex items-center justify-center" style={{backgroundColor: '#003366'}}>
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Navigation Bar */}
            <nav className="h-10 flex items-center" style={{backgroundColor: '#003366'}}>
                <div className="container mx-auto px-2 flex items-center h-full">
                     <Dropdown title="Services-Factories">
                        <DropdownItem label="Approval of Plans" onClick={() => alert('Navigating to Approval of Plans')} />
                    </Dropdown>
                    <Dropdown title="Services-Boilers">
                        <DropdownItem label="Issue of Boiler/Economiser Certificate" onClick={() => onNavigate('application')} />
                    </Dropdown>
                     <Dropdown title="Application Status">
                        <DropdownItem label="Check Status" onClick={() => onNavigate('status')} />
                    </Dropdown>

                    <a href="#" onClick={(e) => {e.preventDefault(); onNavigate('manufacturer')}} className="text-white px-4 py-2 h-full flex items-center text-sm font-medium hover:bg-blue-800 transition-colors">Boiler Manufacturer</a>
                    <a href="#" onClick={(e) => {e.preventDefault(); onNavigate('erector')}} className="text-white px-4 py-2 h-full flex items-center text-sm font-medium hover:bg-blue-800 transition-colors">Boiler Erector</a>

                    <Dropdown title="My Account">
                         <DropdownItem label="Profile" onClick={() => onNavigate('account')} />
                    </Dropdown>
                    <Dropdown title="FAQ">
                         <DropdownItem label="View FAQ" onClick={() => onNavigate('faq')} />
                    </Dropdown>
                     <Dropdown title="HELP-LINE">
                         <DropdownItem label="Contact Us" onClick={() => onNavigate('help')} />
                    </Dropdown>
                </div>
            </nav>
        </header>
    );
};

export default Header;