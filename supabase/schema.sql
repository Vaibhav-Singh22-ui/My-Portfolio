-- Projects Table
CREATE TABLE IF NOT EXISTS public.projects (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    year TEXT NOT NULL,
    description TEXT NOT NULL,
    features TEXT[] NOT NULL,
    tech_stack TEXT[] NOT NULL,
    github_url TEXT NOT NULL,
    image_url TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Enable RLS on Projects
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;

-- Drop policy if exists and create
DROP POLICY IF EXISTS "Allow public read-only access to projects" ON public.projects;
CREATE POLICY "Allow public read-only access to projects" ON public.projects
    FOR SELECT TO anon, authenticated USING (true);

-- Seed Projects Data
INSERT INTO public.projects (id, title, category, year, description, features, tech_stack, github_url, image_url)
VALUES 
('ecommerce', 'Eco Commerce Platform', 'E-Commerce Website', '2025', 
 'A responsive e-commerce platform designed for fast product browsing and purchasing. The platform focuses on user experience, product management, and smooth navigation.', 
 ARRAY['Dynamic Product Listings', 'Interactive Product Categories', 'Fully Responsive Design', 'User-Friendly Interactive Interface', 'Modern Seamless Shopping Experience'], 
 ARRAY['HTML5', 'CSS3', 'JavaScript', 'Bootstrap'], 
 'https://github.com/vaibhavsingh9862-maker/E-Commerce-Project-College', 
 '/projects/ecommerce.png'),
('eventoo', 'Eventoo', 'Event Management Platform', '2025', 
 'An event management platform where users can create, manage, organize, and track events efficiently.', 
 ARRAY['User Authentication Flow Simulation', 'Interactive Event Creation & Publishing', 'Dynamic Event Scheduling', 'Real-time Event Engagement Tracking', 'Sleek & Ultra-Responsive Interface'], 
 ARRAY['HTML5', 'CSS3', 'JavaScript', 'Bootstrap'], 
 'https://github.com/vaibhavsingh9862-maker/Eventoo', 
 '/projects/eventoo.png'),
('learning-analysis', 'Online vs Offline Learning Analysis', 'Data Analytics Project', '2026', 
 'A comprehensive data analysis project focused on determining whether online learning or offline classroom learning provides better outcomes for students. The project involves cleaning educational datasets, performing exploratory data analysis, visualizing trends, and generating high-impact insights using Python''s leading data analysis libraries.', 
 ARRAY['Data Cleaning & Preprocessing pipeline', 'Exploratory Data Analysis (EDA) on student performance', 'Statistical learning comparisons & hypotheses', 'Detailed student attendance and engagement analysis', 'Comprehensive satisfaction and outcome analysis', 'Dynamic visual plotting of average student scores', 'Actionable recommendations report for educational leaders'], 
 ARRAY['Python', 'NumPy', 'Pandas', 'Matplotlib', 'Seaborn', 'Jupyter Notebook'], 
 'https://github.com/vaibhavsingh9862-maker', 
 '/projects/learning_analysis.png')
ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    category = EXCLUDED.category,
    year = EXCLUDED.year,
    description = EXCLUDED.description,
    features = EXCLUDED.features,
    tech_stack = EXCLUDED.tech_stack,
    github_url = EXCLUDED.github_url,
    image_url = EXCLUDED.image_url;


-- Skills Table
CREATE TABLE IF NOT EXISTS public.skills (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT UNIQUE NOT NULL,
    skills TEXT[] NOT NULL,
    display_order INT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Enable RLS on Skills
ALTER TABLE public.skills ENABLE ROW LEVEL SECURITY;

-- Drop policy if exists and create
DROP POLICY IF EXISTS "Allow public read-only access to skills" ON public.skills;
CREATE POLICY "Allow public read-only access to skills" ON public.skills
    FOR SELECT TO anon, authenticated USING (true);

-- Seed Skills Data
INSERT INTO public.skills (title, skills, display_order)
VALUES 
('Frontend Development', ARRAY['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Bootstrap', 'Responsive Web Design'], 1),
('Programming Languages', ARRAY['C', 'C++', 'Python', 'JavaScript'], 2),
('Data Analytics', ARRAY['NumPy', 'Pandas', 'Matplotlib', 'Seaborn', 'Power BI', 'Data Cleaning', 'Data Visualization', 'Exploratory Data Analysis (EDA)'], 3),
('Tools & Technologies', ARRAY['Git', 'GitHub', 'VS Code', 'Power BI'], 4),
('Soft Skills', ARRAY['Problem Solving', 'Teamwork', 'Creativity', 'Leadership', 'Communication', 'Quick Learning'], 5)
ON CONFLICT (title) DO UPDATE SET
    skills = EXCLUDED.skills,
    display_order = EXCLUDED.display_order;


-- About Cards Table
CREATE TABLE IF NOT EXISTS public.about_cards (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    icon TEXT NOT NULL,
    title TEXT UNIQUE NOT NULL,
    desc_text TEXT NOT NULL,
    display_order INT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Enable RLS on About Cards
ALTER TABLE public.about_cards ENABLE ROW LEVEL SECURITY;

-- Drop policy if exists and create
DROP POLICY IF EXISTS "Allow public read-only access to about_cards" ON public.about_cards;
CREATE POLICY "Allow public read-only access to about_cards" ON public.about_cards
    FOR SELECT TO anon, authenticated USING (true);

-- Seed About Cards Data
INSERT INTO public.about_cards (icon, title, desc_text, display_order)
VALUES 
('Code', 'Software Dev', 'Building clean, fast, and structured interfaces using React, Next.js, and TypeScript.', 1),
('Cpu', 'Data Analytics', 'Extracting insights and statistical plots using NumPy, Pandas, Matplotlib, and Seaborn.', 2),
('GraduationCap', 'B.Tech Studies', 'Pursuing Computer Science B.Tech at Geeta University (2025-2029) with a 8.0 CGPA.', 3),
('Sparkles', 'Problem Solver', 'Participating in hackathons and coding events to create web solutions.', 4)
ON CONFLICT (title) DO UPDATE SET
    icon = EXCLUDED.icon,
    desc_text = EXCLUDED.desc_text,
    display_order = EXCLUDED.display_order;


-- Contact Messages Table
CREATE TABLE IF NOT EXISTS public.contact_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Enable RLS on Contact Messages
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- Drop policy if exists and create
DROP POLICY IF EXISTS "Allow public insert-only access to contact_messages" ON public.contact_messages;
CREATE POLICY "Allow public insert-only access to contact_messages" ON public.contact_messages
    FOR INSERT TO anon, authenticated WITH CHECK (true);
