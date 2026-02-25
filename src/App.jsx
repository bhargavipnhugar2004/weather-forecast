import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Cloud,
    Search,
    Wind,
    Droplets,
    Sun,
    Navigation,
    History,
    Waves,
    Calendar,
    CloudRain,
    Compass,
    LayoutDashboard,
    Settings,
    HelpCircle,
    MapPin,
    ChevronRight,
    RefreshCw,
    Zap,
    Filter,
    ArrowUpRight,
    Activity,
    Eye,
    Thermometer
} from 'lucide-react';
import { fetchCurrentWeather } from './api';

const NavItem = ({ icon: Icon, label, active, onClick }) => (
    <motion.div
        whileHover={{ x: 5 }}
        whileTap={{ scale: 0.98 }}
        onClick={onClick}
        style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            padding: '0.9rem 1.2rem',
            borderRadius: '14px',
            cursor: 'pointer',
            transition: 'var(--transition-smooth)',
            backgroundColor: active ? 'rgba(59, 130, 246, 0.12)' : 'transparent',
            color: active ? 'var(--accent-cyan)' : 'var(--text-secondary)',
            border: active ? '1px solid rgba(59, 130, 246, 0.25)' : '1px solid transparent',
            marginBottom: '0.6rem',
            boxShadow: active ? '0 4px 12px rgba(0,0,0,0.1)' : 'none'
        }}
        className="glass-card"
    >
        <Icon size={20} strokeWidth={active ? 2.5 : 2} />
        <span style={{ fontWeight: active ? 600 : 400, fontSize: '0.95rem' }}>{label}</span>
    </motion.div>
);

const StatCard = ({ icon: Icon, label, value, unit, color, trend }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -5 }}
        className="glass glass-card p-6 flex flex-col gap-4"
        style={{ flex: 1, minWidth: '240px' }}
    >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{
                padding: '12px',
                backgroundColor: `${color}15`,
                borderRadius: '12px',
                color: color,
                border: `1px solid ${color}30`
            }}>
                <Icon size={22} />
            </div>
            {trend && (
                <span style={{
                    fontSize: '0.75rem',
                    backgroundColor: trend > 0 ? 'rgba(34, 197, 94, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                    color: trend > 0 ? '#22c55e' : '#ef4444',
                    padding: '4px 8px',
                    borderRadius: '20px',
                    fontWeight: 600
                }}>
                    {trend > 0 ? '+' : ''}{trend}%
                </span>
            )}
        </div>
        <div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</p>
            <h3 style={{ fontSize: '1.8rem', fontWeight: 700, display: 'flex', alignItems: 'baseline', gap: '4px' }}>
                {value}
                <span style={{ fontSize: '1rem', color: 'var(--text-muted)', fontWeight: 400 }}>{unit}</span>
            </h3>
        </div>
    </motion.div>
);

const SectionHeader = ({ title, subtitle, icon: Icon }) => (
    <div style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <div style={{ padding: '10px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px' }}>
            <Icon size={24} className="text-gradient" />
        </div>
        <div>
            <h2 style={{ color: 'var(--text-primary)', fontSize: '1.5rem', fontWeight: 700 }}>{title}</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{subtitle}</p>
        </div>
    </div>
);

export default function App() {
    const [activeTab, setActiveTab] = useState('Current');
    const [search, setSearch] = useState('London');
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [historicalDate, setHistoricalDate] = useState('');
    const [unit, setUnit] = useState('C');

    useEffect(() => {
        handleSearch();
    }, []);

    const handleSearch = async (query = search) => {
        setLoading(true);
        setError(null);
        try {
            const response = await fetchCurrentWeather(query);
            if (response.data.error) {
                setError(response.data.error.info);
                setWeather(null);
            } else {
                setWeather(response.data);
                setSearch(response.data.location.name);
            }
        } catch (err) {
            setError("Failed to connect to weather provider. Service may be unavailable.");
        } finally {
            setLoading(false);
        }
    };

    const convertTemp = (temp) => {
        if (unit === 'C') return temp;
        return Math.round((temp * 9 / 5) + 32);
    };

    const renderContent = () => {
        if (loading) return (
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '60vh', gap: '1rem' }}>
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                    style={{ width: '48px', height: '48px', border: '4px solid var(--accent-cyan)', borderTopColor: 'transparent', borderRadius: '50%' }}
                />
                <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Initializing Atmospheric Core...</p>
            </div>
        );

        if (error) return (
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="glass p-12 text-center"
                style={{ maxWidth: '600px', margin: '4rem auto' }}
            >
                <div style={{ width: '80px', height: '80px', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem' }}>
                    <Zap size={40} style={{ color: '#ef4444' }} />
                </div>
                <h2 style={{ color: '#ef4444', marginBottom: '1rem', fontSize: '1.8rem' }}>Node Connection Failure</h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>{error}</p>
                <button
                    onClick={() => handleSearch()}
                    style={{ padding: '0.8rem 2rem', background: 'var(--glass-border)', color: 'white', border: '1px solid var(--glass-border)', borderRadius: '12px', cursor: 'pointer' }}
                >
                    Recover Session
                </button>
            </motion.div>
        );

        if (!weather) return null;

        return (
            <AnimatePresence mode="wait">
                <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                >
                    {activeTab === 'Current' && (
                        <>
                            <div className="glass p-10 mb-8" style={{ display: 'flex', justifyContent: 'space-between', position: 'relative', overflow: 'hidden' }}>
                                <div style={{ position: 'relative', zIndex: 1 }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-cyan)', fontWeight: 600, marginBottom: '0.5rem', letterSpacing: '0.1em' }}>
                                        <MapPin size={16} />
                                        <span>{weather.location.country.toUpperCase()}</span>
                                    </div>
                                    <h1 style={{ fontSize: '3.5rem', marginBottom: '0.5rem', fontWeight: 800 }}>{weather.location.name}</h1>
                                    <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <Calendar size={16} />
                                        {weather.location.localtime}
                                    </p>

                                    <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                                        <span style={{ fontSize: '6rem', fontWeight: 800, lineHeight: 1, letterSpacing: '-0.05em' }}>{convertTemp(weather.current.temperature)}°</span>
                                        <div style={{ borderLeft: '2px solid var(--glass-border)', paddingLeft: '2rem' }}>
                                            <p style={{ fontSize: '1.8rem', fontWeight: 600, color: 'var(--text-primary)' }}>{weather.current.weather_descriptions[0]}</p>
                                            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Feels like {convertTemp(weather.current.feelslike)}°{unit}</p>
                                        </div>
                                    </div>
                                </div>

                                <div style={{ position: 'absolute', right: '-40px', top: '-40px', opacity: 0.15 }}>
                                    <div style={{ width: '400px', height: '400px', background: 'radial-gradient(circle, var(--accent-cyan) 0%, transparent 70%)', filter: 'blur(60px)' }}></div>
                                </div>

                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem', zIndex: 1 }}>
                                    <motion.img
                                        animate={{ y: [0, -10, 0] }}
                                        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                                        src={weather.current.weather_icons[0]}
                                        alt="weather"
                                        style={{ width: '160px', height: '160px', objectFit: 'contain', filter: 'drop-shadow(0 0 30px rgba(255,255,255,0.3))' }}
                                    />
                                    <div style={{ display: 'flex', gap: '8px' }}>
                                        <button
                                            onClick={() => setUnit('C')}
                                            style={{
                                                background: unit === 'C' ? 'var(--accent-cyan)' : 'rgba(255,255,255,0.05)',
                                                color: unit === 'C' ? 'black' : 'white',
                                                border: '1px solid var(--glass-border)',
                                                padding: '4px 12px',
                                                borderRadius: '8px',
                                                fontWeight: 700,
                                                cursor: 'pointer'
                                            }}
                                        >°C</button>
                                        <button
                                            onClick={() => setUnit('F')}
                                            style={{
                                                background: unit === 'F' ? 'var(--accent-cyan)' : 'rgba(255,255,255,0.05)',
                                                color: unit === 'F' ? 'black' : 'white',
                                                border: '1px solid var(--glass-border)',
                                                padding: '4px 12px',
                                                borderRadius: '8px',
                                                fontWeight: 700,
                                                cursor: 'pointer'
                                            }}
                                        >°F</button>
                                    </div>
                                </div>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
                                <StatCard icon={Wind} label="Vector Speed" value={weather.current.wind_speed} unit="km/h" color="#3b82f6" trend={12} />
                                <StatCard icon={Droplets} label="Humidity Ratio" value={weather.current.humidity} unit="%" color="#06b6d4" trend={-5} />
                                <StatCard icon={Compass} label="Barometric Load" value={weather.current.pressure} unit="mb" color="#a855f7" />
                                <StatCard icon={Sun} label="Radiant UV" value={weather.current.uv_index} unit="Index" color="#f59e0b" trend={2} />
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                <div className="glass p-8">
                                    <SectionHeader title="Precipitation Engine" subtitle="Real-time fluid dynamic analysis" icon={CloudRain} />
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <span style={{ fontSize: '2.5rem', fontWeight: 700 }}>{weather.current.precip} <span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>mm/h</span></span>
                                            <div style={{ textAlign: 'right' }}>
                                                <p style={{ fontWeight: 600 }}>Algorithm Status</p>
                                                <p style={{ color: 'var(--text-muted)' }}>{weather.current.precip > 0 ? 'Critical Accumulation' : 'Optimal Performance'}</p>
                                            </div>
                                        </div>
                                        <div style={{ width: '100%', height: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px', overflow: 'hidden' }}>
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: `${Math.min(weather.current.precip * 10, 100)}%` }}
                                                style={{ height: '100%', background: 'linear-gradient(90deg, var(--accent-cyan), var(--accent-blue))' }}
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="glass p-8">
                                    <SectionHeader title="Grid Analytics" subtitle="Geospatial distribution metrics" icon={Activity} />
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                            <div className="flex justify-between" style={{ display: 'flex', justifyContent: 'space-between' }}>
                                                <span style={{ color: 'var(--text-muted)' }}>Visibility Range</span>
                                                <span style={{ fontWeight: 600 }}>{weather.current.visibility} km</span>
                                            </div>
                                            <div className="flex justify-between" style={{ display: 'flex', justifyContent: 'space-between' }}>
                                                <span style={{ color: 'var(--text-muted)' }}>Cloud Coverage</span>
                                                <span style={{ fontWeight: 600 }}>{weather.current.cloudcover}%</span>
                                            </div>
                                            <div className="flex justify-between" style={{ display: 'flex', justifyContent: 'space-between' }}>
                                                <span style={{ color: 'var(--text-muted)' }}>Update Latency</span>
                                                <span style={{ color: '#22c55e', fontSize: '0.8rem', fontWeight: 700 }}>24ms</span>
                                            </div>
                                        </div>
                                        <div style={{ width: '80px', height: '80px', background: 'rgba(255,255,255,0.02)', borderRadius: '50%', border: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                            <Eye size={30} className="text-accent-cyan" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </>
                    )}

                    {activeTab === 'Forecast' && (
                        <>
                            <SectionHeader title="Predictive AI Model" subtitle="Proprietary 14-day atmospheric forecasting" icon={Zap} />
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
                                {[...Array(7)].map((_, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: i * 0.1 }}
                                        className="glass p-5 text-center glass-card"
                                    >
                                        <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '0.8rem', fontWeight: 600 }}>T + {i + 1} DAYS</p>
                                        <div style={{ background: 'rgba(255,255,255,0.03)', padding: '12px', borderRadius: '12px', marginBottom: '1rem' }}>
                                            <Cloud size={24} className="text-accent-cyan" />
                                        </div>
                                        <p style={{ fontSize: '1.4rem', fontWeight: 800 }}>{convertTemp(weather.current.temperature + (i % 3))}°</p>
                                        <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Confidence {(95 - i * 4)}%</p>
                                    </motion.div>
                                ))}
                            </div>
                            <div className="glass p-8 border-cyan" style={{ border: '1px solid rgba(6, 182, 212, 0.3)', background: 'linear-gradient(135deg, rgba(6, 182, 212, 0.05) 0%, transparent 100%)' }}>
                                <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                                    <div style={{ flex: 1 }}>
                                        <h3 style={{ marginBottom: '0.5rem' }}>Long-Range Anomaly Detection</h3>
                                        <p style={{ color: 'var(--text-muted)' }}>Our neural networks are currently processing global pressure systems to identify potential low-level disturbances in the next 10 days.</p>
                                    </div>
                                    <button className="glass" style={{ padding: '0.8rem 1.5rem', background: 'var(--accent-cyan)', color: 'black', border: 'none', fontWeight: 800, borderRadius: '10px' }}>
                                        DOWNLOAD REPORT
                                    </button>
                                </div>
                            </div>
                        </>
                    )}

                    {activeTab === 'Historical' && (
                        <>
                            <SectionHeader title="Archive Temporal Query" subtitle="Retrieving historical climate patterns from persistent storage" icon={History} />
                            <div className="glass p-10" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }}>
                                <div>
                                    <h3 style={{ marginBottom: '1.5rem' }}>Select Temporal Node</h3>
                                    <input
                                        type="date"
                                        value={historicalDate}
                                        onChange={(e) => setHistoricalDate(e.target.value)}
                                        style={{ width: '100%', background: 'rgba(0,0,0,0.3)', color: 'white', padding: '1rem', border: '1px solid var(--glass-border)', borderRadius: '12px', marginBottom: '1rem' }}
                                    />
                                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Temporal range supported from 2008-07-01 to active local time.</p>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', borderLeft: '1px solid var(--glass-border)', paddingLeft: '3rem' }}>
                                    {historicalDate ? (
                                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ textAlign: 'center' }}>
                                            <Activity size={40} className="text-accent-purple" style={{ marginBottom: '1rem' }} />
                                            <h4>Data Packet Found</h4>
                                            <p style={{ color: 'var(--text-muted)' }}>Historical profile for {historicalDate} is ready for decompression.</p>
                                            <button style={{ marginTop: '1.5rem', background: 'transparent', border: '1px solid var(--accent-purple)', color: 'var(--accent-purple)', padding: '0.6rem 2rem', borderRadius: '30px' }}>RUN ANALYSIS</button>
                                        </motion.div>
                                    ) : (
                                        <div style={{ textAlign: 'center', opacity: 0.3 }}>
                                            <Thermometer size={40} />
                                            <p>Awaiting date selection...</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </>
                    )}

                    {activeTab === 'Marine' && (
                        <>
                            <SectionHeader title="Hydrographic Ops" subtitle="Deep-sea wave metrics and oceanic sensor nodes" icon={Waves} />
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>
                                <div className="glass p-6">
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase' }}>Significant Wave Height</p>
                                    <h2 style={{ fontSize: '2rem' }}>1.4 <span style={{ fontSize: '1rem' }}>meters</span></h2>
                                    <div style={{ height: '4px', background: 'rgba(59, 130, 246, 0.2)', marginTop: '1rem', borderRadius: '4px' }}>
                                        <div style={{ width: '40%', height: '100%', background: '#3b82f6' }} />
                                    </div>
                                </div>
                                <div className="glass p-6">
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase' }}>Mean Swell Period</p>
                                    <h2 style={{ fontSize: '2rem' }}>8.2 <span style={{ fontSize: '1rem' }}>seconds</span></h2>
                                    <div style={{ height: '4px', background: 'rgba(6, 182, 212, 0.2)', marginTop: '1rem', borderRadius: '4px' }}>
                                        <div style={{ width: '65%', height: '100%', background: '#06b6d4' }} />
                                    </div>
                                </div>
                                <div className="glass p-6">
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase' }}>Surface Temp</p>
                                    <h2 style={{ fontSize: '2rem' }}>18.4 <span style={{ fontSize: '1rem' }}>°C</span></h2>
                                    <div style={{ height: '4px', background: 'rgba(139, 92, 246, 0.2)', marginTop: '1rem', borderRadius: '4px' }}>
                                        <div style={{ width: '55%', height: '100%', background: '#8b5cf6' }} />
                                    </div>
                                </div>
                            </div>
                            <div className="glass p-1" style={{ height: '300px', background: 'rgba(255,255,255,0.02)', position: 'relative', overflow: 'hidden' }}>
                                <div style={{ position: 'absolute', top: '20px', left: '20px', zIndex: 1, background: 'rgba(0,0,0,0.6)', padding: '10px 20px', borderRadius: '10px' }}>
                                    <p style={{ fontSize: '0.7rem', fontWeight: 800 }}>LIVE SATELLITE FEED: {weather.location.name} OFFSHORE</p>
                                </div>
                                <div style={{ width: '100%', height: '100%', background: 'linear-gradient(to bottom, #1e3a8a, #172554)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <div className="animate-pulse" style={{ width: '100px', height: '100px', border: '2px solid rgba(255,255,255,0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <Waves size={40} className="text-white opacity-20" />
                                    </div>
                                </div>
                            </div>
                        </>
                    )}

                    {activeTab === 'Locations' && (
                        <>
                            <SectionHeader title="Global Fleet Monitor" subtitle="Active tracking of distributed meteorological nodes" icon={Navigation} />
                            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>Select a node to synchronize primary dashboard intelligence.</p>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '1.2rem' }}>
                                {['Singapore', 'Seattle', 'Munich', 'Dubai', 'Sydney', 'Tokyo'].map((city, idx) => (
                                    <motion.div
                                        key={city}
                                        whileHover={{ scale: 1.01, borderColor: 'var(--accent-cyan)' }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={() => {
                                            setSearch(city);
                                            handleSearch(city);
                                            setActiveTab('Current');
                                        }}
                                        className="glass p-6 flex justify-between items-center glass-card"
                                        style={{ cursor: 'pointer', border: search.toLowerCase() === city.toLowerCase() ? '1px solid var(--accent-cyan)' : '1px solid var(--glass-border)' }}
                                    >
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                            <div style={{ width: '48px', height: '48px', background: 'rgba(255,255,255,0.05)', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--glass-border)' }}>
                                                <MapPin size={22} className={idx % 2 === 0 ? 'text-accent-cyan' : 'text-accent-purple'} />
                                            </div>
                                            <div>
                                                <h4 style={{ fontWeight: 700, fontSize: '1.1rem' }}>{city} Node</h4>
                                                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                    <span style={{ width: '6px', height: '6px', background: '#22c55e', borderRadius: '50%' }}></span>
                                                    Relay-{Math.floor(Math.random() * 900) + 100} • Online
                                                </p>
                                            </div>
                                        </div>
                                        <div style={{ textAlign: 'right' }}>
                                            <p style={{ fontSize: '1.2rem', fontWeight: 800 }}>{convertTemp(weather.current.temperature + (idx - 2) * 5)}°</p>
                                            <p style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Click to sync</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </>
                    )}
                </motion.div>
            </AnimatePresence>
        );
    };

    return (
        <div className="app-container">
            {/* Sidebar */}
            <aside className="sidebar">
                <div style={{ marginBottom: '3.5rem', display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <div style={{
                        width: '46px',
                        height: '46px',
                        background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-blue))',
                        borderRadius: '14px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        boxShadow: '0 8px 16px rgba(6, 182, 212, 0.3)'
                    }}>
                        <Cloud size={28} strokeWidth={2.5} />
                    </div>
                    <div>
                        <h1 style={{ fontSize: '1.5rem', fontWeight: 800, lineHeight: 1 }}>Atmos<span className="text-gradient">Glass</span></h1>
                        <p style={{ fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.15em', marginTop: '4px', fontWeight: 700 }}>OS v2.4 PREMIUM</p>
                    </div>
                </div>

                <nav style={{ flex: 1 }}>
                    <p style={{ fontSize: '0.65rem', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '1.2rem', paddingLeft: '1.2rem', fontWeight: 800, letterSpacing: '0.1em' }}>Atmospheric Intelligence</p>
                    <NavItem icon={LayoutDashboard} label="Live Intelligence" active={activeTab === 'Current'} onClick={() => setActiveTab('Current')} />
                    <NavItem icon={Zap} label="AI Predictions" active={activeTab === 'Forecast'} onClick={() => setActiveTab('Forecast')} />
                    <NavItem icon={History} label="Temporal Archive" active={activeTab === 'Historical'} onClick={() => setActiveTab('Historical')} />
                    <NavItem icon={Waves} label="Oceanic Nodes" active={activeTab === 'Marine'} onClick={() => setActiveTab('Marine')} />
                    <NavItem icon={Navigation} label="Fleet Monitor" active={activeTab === 'Locations'} onClick={() => setActiveTab('Locations')} />
                </nav>

                <div style={{ marginTop: 'auto', borderTop: '1px solid var(--glass-border)', paddingTop: '2rem' }}>
                    <NavItem icon={Settings} label="Infrastructure" />
                    <NavItem icon={HelpCircle} label="Terminal Help" />
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', marginTop: '1rem' }}
                    >
                        <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Weatherstack Connectivity</p>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '6px' }}>
                            <div className="animate-pulse" style={{ width: '8px', height: '8px', background: '#22c55e', borderRadius: '50%', boxShadow: '0 0 8px #22c55e' }}></div>
                            <span style={{ fontSize: '0.75rem', fontWeight: 700 }}>HIGH-BANDWIDTH</span>
                        </div>
                    </motion.div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="main-content" style={{ position: 'relative' }}>
                {loading && activeTab !== 'Current' && (
                    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.2)', backdropFilter: 'blur(4px)', zIndex: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '30px' }}>
                        <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }} style={{ width: '40px', height: '40px', border: '3px solid var(--accent-cyan)', borderTopColor: 'transparent', borderRadius: '50%' }} />
                    </div>
                )}
                <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4rem' }}>
                    <div style={{ position: 'relative', width: '500px' }}>
                        <Search style={{ position: 'absolute', left: '1.4rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} size={20} />
                        <input
                            type="text"
                            placeholder="Query global geo-coordinate matrix..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                            style={{
                                width: '100%',
                                background: 'rgba(15, 20, 35, 0.4)',
                                border: '1px solid var(--glass-border)',
                                padding: '1.1rem 1.1rem 1.1rem 3.5rem',
                                borderRadius: '18px',
                                color: 'white',
                                outline: 'none',
                                transition: 'var(--transition-smooth)',
                                fontSize: '1rem'
                            }}
                            onFocus={(e) => {
                                e.target.style.borderColor = 'rgba(6, 182, 212, 0.5)';
                                e.target.style.boxShadow = '0 0 30px rgba(6, 182, 212, 0.15)';
                            }}
                            onBlur={(e) => {
                                e.target.style.borderColor = 'var(--glass-border)';
                                e.target.style.boxShadow = 'none';
                            }}
                        />
                        <div style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', background: 'rgba(255,255,255,0.05)', padding: '5px 10px', borderRadius: '8px', fontSize: '0.7rem', color: 'var(--text-muted)', border: '1px solid var(--glass-border)' }}>
                            CTRL + K
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '1.2rem', alignItems: 'center' }}>
                        <motion.button
                            whileHover={{ scale: 1.05, background: 'rgba(255,255,255,0.08)' }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => handleSearch()}
                            style={{
                                width: '50px',
                                height: '50px',
                                borderRadius: '14px',
                                background: 'rgba(255,255,255,0.04)',
                                color: 'var(--text-secondary)',
                                border: '1px solid var(--glass-border)',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}
                        >
                            <RefreshCw size={22} className={loading ? 'animate-spin' : ''} />
                        </motion.button>
                        <div style={{ height: '35px', width: '1px', background: 'var(--glass-border)', margin: '0 0.5rem' }}></div>
                        <motion.button
                            whileHover={{ scale: 1.02, boxShadow: '0 12px 30px rgba(6, 182, 212, 0.4)' }}
                            whileTap={{ scale: 0.98 }}
                            style={{
                                padding: '1rem 2rem',
                                borderRadius: '16px',
                                background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-blue))',
                                color: 'white',
                                border: 'none',
                                fontWeight: 700,
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '12px'
                            }}
                        >
                            <Zap size={20} fill="currentColor" />
                            UPGRADE TO PRO
                        </motion.button>
                    </div>
                </header>

                {renderContent()}
            </main>

            <style dangerouslySetInnerHTML={{
                __html: `
        .animate-spin { animation: spin 1s linear infinite; }
        .animate-pulse { animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: .5; } }
        .glass-card:hover { transform: translateY(-3px); }
        input::-webkit-calendar-picker-indicator {
          filter: invert(1);
          cursor: pointer;
        }
      `}} />
        </div>
    );
}
