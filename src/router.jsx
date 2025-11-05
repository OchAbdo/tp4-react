import React, { lazy } from 'react'
import { createBrowserRouter, redirect } from 'react-router-dom'
import App from './App.jsx'
import ErrorBoundary from './ErrorBoundary.jsx'
import Home from './Home.jsx'
import Search from './Search.jsx'
import NotFound from './NotFound.jsx'

// Pages Lazy
const About = lazy(() => import('./About.jsx'))
const Users = lazy(() => import('./Users.jsx'))
const UserDetail = lazy(() => import('./UserDetail.jsx'))


export const router = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        errorElement: <ErrorBoundary />,
        children: [
            { index: true, element: <Home /> },
            // Query params demo
            { path: 'search', element: <Search /> },
            // Lazy About
            {
                path: 'about',
                element: (
                    <React.Suspense fallback={<div
                        style={{ padding: 16 }}>Loading…</div>}>
                        <About />
                    </React.Suspense>
                ),
            },
            // Users list + dynamic param (lazy)
            {
                path: 'users',
                element: (
                    <React.Suspense fallback={<div
                        style={{ padding: 16 }}>Loading…</div>}>
                        <Users />
                    </React.Suspense>
                ),
            },
            {
                path: 'users/:id',
                element: (
                    <React.Suspense fallback={<div
                        style={{ padding: 16 }}>Loading…</div>}>
                        <UserDetail />
                    </React.Suspense>
                ),
            },
            // Redirect simple{ path: 'start', loader: () => redirect('/users') },
            // 404
            { path: '*', element: <NotFound /> },
        ],
    },
])