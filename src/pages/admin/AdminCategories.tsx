import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { getCategories, createCategory } from '@/services/admin';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Ticket, Plus } from 'lucide-react';
import { toast } from '@/components/ui/toast';

export default function AdminCategories() {
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');

  useEffect(() => {
    load();
  }, []);

  async function load() {
    try {
      const data = await getCategories();
      setCategories(data ?? []);
    } catch {
      toast.error('Failed to load categories');
    } finally {
      setLoading(false);
    }
  }

  async function handleAdd() {
    if (!name) return;
    try {
      await createCategory({ name, description: description || undefined, default_priority: priority });
      toast.success('Category added');
      setName(''); setDescription(''); setPriority('medium');
      await load();
    } catch (e: any) {
      toast.error(e.message || 'Failed to add category');
    }
  }

  if (loading) return <div className="p-8">Loading...</div>;

  return (
    <div className="container-px mx-auto py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Complaint Categories</h1>
          <p className="text-slate-600">Manage maintenance categories</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Ticket className="w-4 h-4" /> Add Category
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input placeholder="Category name (e.g. Plumbing)" value={name} onChange={(e) => setName(e.target.value)} />
            <Textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
            <div className="space-y-2">
              <label className="text-xs font-medium text-slate-500 uppercase">Default priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="h-10 rounded-md border border-slate-200 bg-white px-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="critical">Critical</option>
              </select>
            </div>
            <Button variant="primary" onClick={handleAdd} disabled={!name}>Add Category</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Categories</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {categories.map((c) => (
                <div key={c.id} className="flex items-center justify-between px-3 py-2 rounded-lg border border-slate-100 bg-slate-50">
                  <div className="flex items-center gap-3">
                    <Ticket className="w-4 h-4 text-slate-400" />
                    <div>
                      <p className="text-sm text-slate-900">{c.name}</p>
                      <p className="text-xs text-slate-500">{c.description ?? 'No description'}</p>
                    </div>
                  </div>
                  <Badge status="default">{c.default_priority}</Badge>
                </div>
              ))}
              {categories.length === 0 && (
                <div className="p-6 text-center text-slate-500">No categories found</div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
