"use client";
import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, useNavigate, Outlet, Navigate } from 'react-router-dom';

// --- Firebase Integration ---
import { initializeApp } from "firebase/app";
import { 
    getAuth, 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword,
    onAuthStateChanged,
    signOut
} from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyAJkb-NbtfuWMGnNljF85Z9UenDcfNhgRo",
    authDomain: "hackathon-82381.firebaseapp.com",
    projectId: "hackathon-82381",
    storageBucket: "hackathon-82381.appspot.com", 
    messagingSenderId: "894106093680",
    appId: "1:894106093680:web:22b4ad8f453699c34c0cb5"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// --- Recharts (Charting Library) Setup ---
const Recharts = window.Recharts;
const { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } = Recharts || {};

// --- MOCK DATA ---
const initialTargets = [ 
    { id: 1, name: 'DSA', goal: 60, progress: 45 }, 
    { id: 2, name: 'Backend Dev', goal: 120, progress: 90 }, 
    { id: 3, name: 'Project Work', goal: 90, progress: 30 }
];
const initialTodos = [ 
    { id: 1, text: 'Finish chapter 4 of DSA book', completed: true }, 
    { id: 2, text: 'Build API endpoint for user profiles', completed: false }, 
    { id: 3, text: 'Deploy the staging server', completed: false }
];
const analyticsData = [ 
    { name: 'Mon', study: 240, break: 60 }, { name: 'Tue', study: 180, break: 45 }, 
    { name: 'Wed', study: 300, break: 75 }, { name: 'Thu', study: 220, break: 90 }, 
    { name: 'Fri', study: 280, break: 50 }, { name: 'Sat', study: 350, break: 100 }, 
    { name: 'Sun', study: 120, break: 30 }
];

// --- MATURE STYLES ---
const GlobalStyles = () => (
    <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap');

        :root { 
            --bg-base: #0a0a0a;
            --bg-card: #121214;
            --bg-hover: #1e1e20;
            --border-subtle: rgba(255, 255, 255, 0.06);
            --border-focus: rgba(255, 255, 255, 0.2);
            --text-primary: #ededed;
            --text-secondary: #888888;
            --accent: #ededed;
            --accent-muted: #27272a;
            --success: #10b981;
            --danger: #ef4444;
            --radius-md: 8px;
            --radius-sm: 6px;
        }

        body { 
            margin: 0; 
            font-family: 'Inter', -apple-system, sans-serif; 
            background-color: var(--bg-base); 
            color: var(--text-primary); 
            letter-spacing: -0.01em;
            -webkit-font-smoothing: antialiased;
        }

        /* Subtle premium background glow */
        .ambient-background { 
            position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; 
            background: radial-gradient(circle at 50% 0%, rgba(29, 30, 36, 1) 0%, rgba(10, 10, 10, 1) 60%);
            z-index: 0; pointer-events: none;
        }

        .app-container { position: relative; z-index: 1; min-height: 100vh; padding: 2rem 1.5rem; }
        .app-header { max-width: 72rem; margin: 0 auto 3rem auto; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border-subtle); padding-bottom: 1.5rem; }
        
        .header-title { font-size: 1.25rem; font-weight: 600; display: flex; align-items: center; margin: 0; letter-spacing: -0.03em;}
        .header-emoji { margin-right: 0.5rem; font-size: 1.1rem; filter: grayscale(0.2); }
        
        .main-grid { max-width: 72rem; margin: 0 auto; display: grid; grid-template-columns: 1fr; gap: 1.5rem; }
        .column-left, .column-right { display: flex; flex-direction: column; gap: 1.5rem; }
        
        /* Auth Styles */
        .auth-page { max-width: 360px; margin: 6rem auto; }
        .auth-form { display: flex; flex-direction: column; gap: 1rem; margin-top: 1.5rem;}
        .auth-form input, .manage-targets-form input, .todo-form input { 
            background-color: var(--bg-base); color: var(--text-primary); 
            padding: 0.75rem 1rem; border-radius: var(--radius-sm); 
            border: 1px solid var(--border-subtle); font-family: inherit; font-size: 0.9rem;
            transition: border-color 0.2s ease;
        }
        .auth-form input:focus, .manage-targets-form input:focus, .todo-form input:focus { 
            outline: none; border-color: var(--border-focus); 
        }
        button { font-family: inherit; transition: all 0.2s ease; }
        .btn-primary { 
            background-color: var(--text-primary); color: var(--bg-base); 
            padding: 0.75rem 1rem; border-radius: var(--radius-sm); border: none; 
            font-weight: 500; cursor: pointer; font-size: 0.9rem;
        }
        .btn-primary:hover { opacity: 0.9; }
        .auth-switch { color: var(--text-secondary); text-align: center; margin-top: 1.5rem; font-size: 0.85rem; }
        .auth-switch a { color: var(--text-primary); text-decoration: none; font-weight: 500; }
        
        /* Cards */
        .card { 
            background-color: var(--bg-card); 
            border-radius: var(--radius-md); 
            padding: 1.5rem; 
            border: 1px solid var(--border-subtle); 
            box-shadow: 0 4px 24px -4px rgba(0, 0, 0, 0.5); 
        }
        .title { font-size: 0.9rem; font-weight: 500; color: var(--text-secondary); margin: 0 0 1.25rem 0; text-transform: uppercase; letter-spacing: 0.05em; }
        
        /* Progress Bars */
        .progress-bar-label { display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem; font-size: 0.9rem; font-weight: 500; }
        .progress-bar-label span:last-child { color: var(--text-secondary); font-variant-numeric: tabular-nums; }
        .progress-bar-bg, .progress-bar-bg-small { 
            width: 100%; background-color: var(--accent-muted); 
            border-radius: 4px; overflow: hidden; 
        }
        .progress-bar-bg { height: 6px; }
        .progress-bar-bg-small { height: 4px; }
        .progress-bar-fg, .progress-bar-fg-small { 
            background-color: var(--accent); height: 100%; border-radius: 4px; 
            transition: width 0.5s ease;
        }
        
        .summary-divider { height: 1px; background-color: var(--border-subtle); margin: 1.5rem 0; }
        .summary-stat { display: flex; justify-content: space-between; align-items: center; font-size: 0.95rem; }
        .summary-stat .label { color: var(--text-secondary); }
        .summary-stat .value { font-weight: 500; color: var(--text-primary); font-variant-numeric: tabular-nums; }
        .summary-stat.danger .value { color: var(--danger); }
        
        .custom-targets-container { display: flex; flex-direction: column; gap: 1.25rem; }
        
        /* Streak */
        .streak-display { text-align: center; padding: 1rem 0; }
        .streak-value { font-size: 2.5rem; font-weight: 600; color: var(--text-primary); margin-bottom: 0.25rem; }
        .streak-text { color: var(--text-secondary); font-size: 0.9rem; }
        
        /* Todos */
        .todo-form { display: flex; gap: 0.5rem; margin-bottom: 1.25rem; }
        .todo-form input { flex-grow: 1; }
        .todo-form button { 
            background-color: var(--accent-muted); color: var(--text-primary); 
            padding: 0 1rem; border-radius: var(--radius-sm); border: 1px solid var(--border-subtle); cursor: pointer; 
        }
        .todo-form button:hover { background-color: var(--bg-hover); }
        
        .todo-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 0.25rem; }
        .todo-list-item { 
            display: flex; align-items: center; padding: 0.5rem; 
            border-radius: var(--radius-sm); border: 1px solid transparent;
            transition: background 0.2s ease;
        }
        .todo-list-item:hover { background-color: rgba(255, 255, 255, 0.02); }
        .todo-text-container { flex-grow: 1; cursor: pointer; display: flex; align-items: center; font-size: 0.9rem; }
        .todo-list input[type="checkbox"] { 
            margin-right: 0.75rem; width: 1.1rem; height: 1.1rem; 
            accent-color: var(--text-primary); cursor: pointer;
        }
        .todo-list .completed { text-decoration: line-through; color: var(--text-secondary); }
        
        /* Manage Targets */
        .manage-targets-form { display: flex; flex-direction: column; gap: 0.75rem; margin-bottom: 1.5rem; }
        .manage-targets-form .form-input-group { display: flex; gap: 0.75rem; }
        .targets-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 0.5rem; }
        .targets-list li { 
            display: flex; justify-content: space-between; align-items: center; 
            padding: 0.75rem; border-radius: var(--radius-sm); background: var(--bg-base);
            border: 1px solid var(--border-subtle); font-size: 0.9rem;
        }
        
        .button-icon { 
            background: none; border: none; color: var(--text-secondary); 
            cursor: pointer; padding: 0.25rem; display: flex; align-items: center; justify-content: center;
            border-radius: 4px;
        }
        .button-icon:hover { color: var(--danger); background: rgba(239, 68, 68, 0.1); }
        
        .chart-container { height: 260px; margin-top: 1rem; }
        .chart-placeholder { background-color: var(--bg-base); border: 1px dashed var(--border-subtle); border-radius: var(--radius-sm); display: flex; align-items: center; justify-content: center; height: 100%; color: var(--text-secondary); font-size: 0.9rem; }
        
        .user-menu { position: relative; }
        .user-icon { width: 32px; height: 32px; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; border: 1px solid var(--border-subtle); color: var(--text-secondary); transition: all 0.2s; }
        .user-icon:hover { color: var(--text-primary); border-color: var(--border-focus); }
        .user-dropdown { position: absolute; top: 40px; right: 0; background-color: var(--bg-card); border-radius: var(--radius-sm); border: 1px solid var(--border-subtle); overflow: hidden; z-index: 10; min-width: 120px; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.5); }
        .user-dropdown button { background: none; border: none; color: var(--text-secondary); padding: 0.75rem 1rem; width: 100%; text-align: left; cursor: pointer; font-size: 0.9rem; }
        .user-dropdown button:hover { background-color: var(--bg-hover); color: var(--text-primary); }
        
        .loading-container { display: flex; align-items: center; justify-content: center; height: 100vh; font-size: 0.9rem; color: var(--text-secondary); background: var(--bg-base); }

        @media (min-width: 1024px) { 
            .main-grid { grid-template-columns: 2fr 1.2fr; } 
            .column-left { grid-column: 1; } 
            .column-right { grid-column: 2; } 
        }
    `}</style>
);

// --- SVG ICONS ---
const UserIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>);
const TrashIcon = () => ( <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg> );

// --- Reusable UI Components ---
const Card = ({ children, className }) => ( <div className={`card ${className || ''}`}>{children}</div> );
const Title = ({ children }) => ( <h2 className="title">{children}</h2> );

// --- PAGE COMPONENTS ---

const DashboardPage = ({ targets, todos, todoInput, setTodoInput, handleAddTodo, toggleTodo, deleteTodo, handleAddTarget, deleteTarget, streak, wastedTime }) => {
    const totalGoal = 240; 
    const totalProgress = targets.reduce((sum, t) => sum + t.progress, 0);
    
    return (
        <main className="main-grid">
            <div className="column-left">
                <Card>
                    <Title>Today's Overview</Title>
                    <div>
                        <div className="progress-bar-label">
                            <span>Intentional Focus</span>
                            <span>{Math.floor(totalProgress / 60)}h {totalProgress % 60}m / {Math.floor(totalGoal / 60)}h {totalGoal % 60}m</span>
                        </div>
                        <div className="progress-bar-bg"><div className="progress-bar-fg" style={{ width: `${(totalProgress / totalGoal) * 100}%` }}></div></div>
                    </div>
                    <div className="summary-divider"></div>
                    <div className="summary-stat danger">
                        <span className="label">Unconscious / Timepass</span>
                        <span className="value">{Math.floor(wastedTime / 60)}h {wastedTime % 60}m</span>
                    </div>
                </Card>
                
                <Card>
                    <Title>Session Goals</Title>
                    <div className="custom-targets-container">
                        {targets.map(target => (
                            <div key={target.id}>
                                <div className="progress-bar-label">
                                    <span>{target.name}</span>
                                    <span>{Math.floor(target.progress / 60)}h {target.progress % 60}m</span>
                                </div>
                                <div className="progress-bar-bg-small">
                                    <div className="progress-bar-fg-small" style={{ width: `${(target.progress / target.goal) * 100}%` }}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>

                <Card>
                    <Title>Activity Trends</Title>
                    <div className="chart-container">
                        {Recharts ? (
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={analyticsData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                                    <YAxis stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
                                    <XAxis dataKey="name" stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
                                    <Tooltip 
                                        cursor={{fill: '#1e1e20'}}
                                        contentStyle={{ backgroundColor: '#121214', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '8px', color: '#ededed', fontSize: '13px' }}
                                        itemStyle={{ color: '#ededed' }}
                                    />
                                    <Bar dataKey="study" fill="#ededed" name="Focus (mins)" radius={[2, 2, 0, 0]} barSize={24} />
                                    <Bar dataKey="break" fill="#3f3f46" name="Timepass (mins)" radius={[2, 2, 0, 0]} barSize={24} />
                                </BarChart>
                            </ResponsiveContainer>
                        ) : (
                            <div className="chart-placeholder"><p>Chart library loading...</p></div>
                        )}
                    </div>
                </Card>
            </div>
            
            <div className="column-right">
                <Card>
                    <Title>Momentum Streak</Title>
                    <div className="streak-display">
                        <div className="streak-value">{streak}</div>
                        <div className="streak-text">Days of conscious focus</div>
                    </div>
                </Card>

                <Card>
                    <Title>Action Items</Title>
                    <form onSubmit={handleAddTodo} className="todo-form">
                        <input type="text" value={todoInput} onChange={(e) => setTodoInput(e.target.value)} placeholder="What needs to be done?"/>
                        <button type="submit">Add</button>
                    </form>
                    <ul className="todo-list">
                        {todos.map(todo => (
                            <li key={todo.id} className="todo-list-item">
                                <div className="todo-text-container" onClick={() => toggleTodo(todo.id)}>
                                    <input type="checkbox" checked={todo.completed} readOnly/>
                                    <span className={todo.completed ? 'completed' : ''}>{todo.text}</span>
                                </div>
                                <button onClick={() => deleteTodo(todo.id)} className="button-icon"><TrashIcon/></button>
                            </li>
                        ))}
                    </ul>
                </Card>
                
                <Card>
                    <Title>Configure Categories</Title>
                    <form onSubmit={handleAddTarget} className="manage-targets-form">
                        <input name="name" type="text" placeholder="Category Name (e.g. Research)" required />
                        <div className="form-input-group">
                            <input name="hours" type="number" placeholder="Hours" min="0" />
                            <input name="minutes" type="number" placeholder="Mins" min="0" max="59" />
                        </div>
                        <button type="submit" className="btn-primary">Create Category</button>
                    </form>
                    <ul className="targets-list">
                        {targets.map(target => (
                            <li key={target.id}>
                                <span>{target.name} <span style={{color: 'var(--text-secondary)', marginLeft: '8px'}}>{Math.floor(target.goal / 60)}h {target.goal % 60}m</span></span>
                                <button onClick={() => deleteTarget(target.id)} className="button-icon"><TrashIcon/></button>
                            </li>
                        ))}
                    </ul>
                </Card>
            </div>
        </main>
    );
};

const LoginPage = () => {
    const navigate = useNavigate();
    const [error, setError] = useState('');
    
    const handleLogin = async (e) => {
        e.preventDefault();
        const email = e.target.elements.email.value;
        const password = e.target.elements.password.value;
        try {
            await signInWithEmailAndPassword(auth, email, password);
            navigate('/');
        } catch (err) {
            setError('Invalid credentials.');
            console.error(err);
        }
    };
    
    return (
        <div className="auth-page">
            <Card>
                <Title>Sign In to Momentum</Title>
                <form className="auth-form" onSubmit={handleLogin}>
                    <input name="email" type="email" placeholder="Email address" required />
                    <input name="password" type="password" placeholder="Password" required />
                    {error && <p style={{color: 'var(--danger)', fontSize: '0.85rem', margin: '0'}}>{error}</p>}
                    <button type="submit" className="btn-primary">Sign In</button>
                </form>
                <p className="auth-switch">New here? <Link to="/register">Create an account</Link></p>
            </Card>
        </div>
    );
};

const RegisterPage = () => {
    const navigate = useNavigate();
    const [error, setError] = useState('');
    
    const handleRegister = async (e) => {
        e.preventDefault();
        const email = e.target.elements.email.value;
        const password = e.target.elements.password.value;
        const confirmPassword = e.target.elements.confirmPassword.value;

        if (password !== confirmPassword) {
            return setError("Passwords do not match.");
        }

        try {
            await createUserWithEmailAndPassword(auth, email, password);
            navigate('/');
        } catch (err) {
            setError('Failed to create account. Email may be in use.');
            console.error(err);
        }
    };

    return (
        <div className="auth-page">
            <Card>
                <Title>Create an Account</Title>
                <form className="auth-form" onSubmit={handleRegister}>
                    <input name="email" type="email" placeholder="Email address" required />
                    <input name="password" type="password" placeholder="Password" required />
                    <input name="confirmPassword" type="password" placeholder="Confirm password" required />
                    {error && <p style={{color: 'var(--danger)', fontSize: '0.85rem', margin: '0'}}>{error}</p>}
                    <button type="submit" className="btn-primary">Register</button>
                </form>
                <p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p>
            </Card>
        </div>
    );
};

// --- Header & Layout Components ---
const Header = ({ user }) => {
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await signOut(auth);
            setDropdownOpen(false);
        } catch (error) {
            console.error("Failed to log out:", error);
        }
    };
    
    const handleLogin = () => { navigate('/login'); setDropdownOpen(false); };

    return (
        <header className="app-header">
            <div className="header-title-container">
                <h1 className="header-title">
                    <span className="header-emoji">⚡</span> Momentum
                </h1>
            </div>
            <div className="user-menu">
                <div className="user-icon" onClick={() => setDropdownOpen(!dropdownOpen)}>
                    <UserIcon />
                </div>
                {dropdownOpen && (
                    <div className="user-dropdown">
                        {user ? (<button onClick={handleLogout}>Sign Out</button>) : (<button onClick={handleLogin}>Sign In</button>)}
                    </div>
                )}
            </div>
        </header>
    );
};

const Layout = ({ user }) => (
    <>
        <GlobalStyles />
        <div className="ambient-background"></div>
        <div className="app-container">
            <Header user={user} />
            <Outlet />
        </div>
    </>
);

const ProtectedRoute = ({ user, children }) => {
    if (user === null) { 
        return <Navigate to="/login" replace />;
    }
    return children;
};

// --- Main App Component ---
export default function App() {
    const [user, setUser] = useState(undefined); 
    
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
        });
        return () => unsubscribe(); 
    }, []);

    const [targets, setTargets] = useState(initialTargets);
    const [todos, setTodos] = useState(initialTodos);
    const [todoInput, setTodoInput] = useState('');
    const [streak, setStreak] = useState(5);
    const [wastedTime, setWastedTime] = useState(75);

    const handleAddTodo = (e) => { e.preventDefault(); if (todoInput.trim() === '') return; setTodos([...todos, { id: Date.now(), text: todoInput, completed: false }]); setTodoInput(''); };
    const toggleTodo = (id) => { setTodos(todos.map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo)); };
    const deleteTodo = (id) => { setTodos(todos.filter(todo => todo.id !== id)); };
    const handleAddTarget = (e) => { e.preventDefault(); const name = e.target.elements.name.value; const hours = parseInt(e.target.elements.hours.value) || 0; const minutes = parseInt(e.target.elements.minutes.value) || 0; const goalTime = (hours * 60) + minutes; if (name && goalTime > 0) { setTargets([...targets, { id: Date.now(), name, goal: goalTime, progress: 0 }]); e.target.reset(); } };
    const deleteTarget = (id) => { setTargets(targets.filter(target => target.id !== id)); };
    
    if (user === undefined) {
        return (
            <>
                <GlobalStyles />
                <div className="loading-container">Authenticating...</div>
            </>
        );
    }

    return (
        <BrowserRouter>
            <Routes>
                <Route element={<Layout user={user} />}>
                    <Route 
                        path="/" 
                        element={
                            <ProtectedRoute user={user}>
                                <DashboardPage 
                                    targets={targets} todos={todos} todoInput={todoInput}
                                    setTodoInput={setTodoInput} handleAddTodo={handleAddTodo}
                                    toggleTodo={toggleTodo} deleteTodo={deleteTodo}
                                    handleAddTarget={handleAddTarget} deleteTarget={deleteTarget}
                                    streak={streak} wastedTime={wastedTime}
                                />
                            </ProtectedRoute>
                        } 
                    />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}