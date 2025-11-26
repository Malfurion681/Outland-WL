'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Users, FileText, BarChart2 } from 'lucide-react';

// This is now the main dashboard page for the admin panel.
export default function AdminDashboardPage() {
    const router = useRouter();

    // Redirect to staff page for now, as it's the main feature.
    // In the future, this page will show stats.
    useEffect(() => {
        router.replace('/admin/staff');
    }, [router]);


    return (
      <div className="container mx-auto p-4">
          <h1 className="text-3xl font-bold mb-8">Tableau de bord</h1>
            <p>Redirection vers la gestion des utilisateurs...</p>
      </div>
    );
}
