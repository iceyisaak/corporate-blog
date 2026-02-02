import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { PrivateRoute } from './components/PrivateRoute';
import { Home } from './pages/Home';
import { Blog } from './pages/Blog';
import { Post } from './pages/Post';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { PostEditor } from './pages/PostEditor';
import { Legal } from './pages/Legal';
import { Impressum } from './pages/Impressum';
import { Services } from './pages/Services';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<Post />} />
          <Route path="/services" element={<Services />} />
          <Route path="/admin/login" element={<Login />} />
          <Route path="/legal" element={<Legal />} />
          <Route path="/impressum" element={<Impressum />} />
          
          {/* Protected Routes */}
          <Route
            path="/admin/dashboard"
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/admin/posts/new"
            element={
              <PrivateRoute>
                <PostEditor />
              </PrivateRoute>
            }
          />
          <Route
            path="/admin/posts/:id/edit"
            element={
              <PrivateRoute>
                <PostEditor />
              </PrivateRoute>
            }
          />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
