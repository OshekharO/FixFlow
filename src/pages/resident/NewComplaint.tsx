import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { createComplaint, getCategories } from '@/services/complaints';
import { getPropertyIdByOrganizationId } from '@/services/admin';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from '@/components/ui/toast';
import { AlertCircle, Ticket, Building2, Image as ImageIcon } from 'lucide-react';

const schema = z.object({
  category_id: z.string().min(1, 'Select a category'),
  building_id: z.string().optional(),
  unit_id: z.string().optional(),
  title: z.string().min(3, 'Title must be at least 3 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  priority: z.enum(['low', 'medium', 'high', 'critical']),
  location_description: z.string().min(3, 'Location description is required'),
});

export default function NewComplaint() {
  const { profile, membership } = useAuth();
  const navigate = useNavigate();
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [files, setFiles] = useState<File[]>([]);

  useEffect(() => {
    getCategories().then(setCategories).catch(() => {});
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<z.infer<typeof schema>>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: z.infer<typeof schema>) => {
    if (!profile || !membership) return;
    setLoading(true);
    try {
      const propertyId = await getPropertyIdByOrganizationId(membership.organization_id);
      if (!propertyId) throw new Error('No property found for this organization');
      await createComplaint({
        property_id: propertyId,
        reported_by: profile.id,
        category_id: data.category_id,
        building_id: data.building_id,
        unit_id: data.unit_id,
        title: data.title,
        description: data.description,
        priority: data.priority,
        location_description: data.location_description,
        files,
      });
      toast.success('Complaint submitted successfully');
      reset();
      setFiles([]);
      navigate('/resident/complaints');
    } catch (e: any) {
      toast.error(e.message || 'Failed to submit complaint');
    } finally {
      setLoading(false);
    }
  };

  const handleFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files ?? []);
    const invalid = selected.filter(
      (f) => !['image/jpeg', 'image/png', 'image/webp'].includes(f.type) || f.size > 2 * 1024 * 1024,
    );
    if (invalid.length) {
      toast.error('Only JPEG, PNG, WebP up to 2 MB allowed');
      return;
    }
    setFiles([...files, ...selected]);
  };

  const removeFile = (index: number) => setFiles(files.filter((_, i) => i !== index));

  return (
    <div className="container-px mx-auto py-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Submit a Complaint</h1>
          <p className="text-slate-600">Report a maintenance issue in your property</p>
        </div>
        <Button variant="outline" asChild>
          <Link to="/resident/complaints">Back to complaints</Link>
        </Button>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Ticket className="w-4 h-4" /> Complaint Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700">Category</label>
                <Select {...register('category_id')}>
                  <option value="">Select category</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </Select>
                {errors.category_id && <p className="text-xs text-error">{errors.category_id.message}</p>}
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700">Building</label>
                <Select {...register('building_id')}>
                  <option value="">Select building</option>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700">Unit</label>
                <Select {...register('unit_id')}>
                  <option value="">Select unit</option>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700">Title</label>
                <Input {...register('title')} placeholder="e.g. Leaking kitchen tap" />
                {errors.title && <p className="text-xs text-error">{errors.title.message}</p>}
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700">Description</label>
                <Textarea {...register('description')} placeholder="Describe the issue..." />
                {errors.description && <p className="text-xs text-error">{errors.description.message}</p>}
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700">Priority</label>
                <Select {...register('priority')}>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="critical">Critical</option>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700">Location description</label>
                <Input {...register('location_description')} placeholder="e.g. 3rd floor, wing B" />
                {errors.location_description && <p className="text-xs text-error">{errors.location_description.message}</p>}
              </div>

              <Button type="submit" variant="primary" className="w-full" disabled={loading}>
                {loading ? 'Submitting...' : 'Submit Complaint'}
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ImageIcon className="w-4 h-4" /> Attach Photos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <label className="block text-sm font-medium text-slate-700">Issue photographs</label>
              <div className="border-2 border-dashed border-slate-200 rounded-lg p-6 text-center hover:border-primary-300 transition">
                <input type="file" multiple accept="image/jpeg,image/png,image/webp" onChange={handleFiles} className="hidden" />
                <Button variant="outline" size="sm" className="w-full">
                  Choose files
                </Button>
                <p className="text-xs text-slate-500 mt-2">JPEG, PNG, WebP • Max 2 MB each</p>
              </div>

              <div className="space-y-2">
                {files.map((f, i) => (
                  <div key={i} className="flex items-center justify-between px-3 py-2 rounded border border-slate-200 bg-slate-50">
                    <span className="text-sm text-slate-700 truncate">{f.name}</span>
                    <Button variant="outline" size="sm" onClick={() => removeFile(i)}>Remove</Button>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
