import { NextResponse } from 'next/server';
import { cloudinary } from '@/lib/cloudinary';

interface CloudinaryResource {
    public_id: string;
    created_at: string;
}

export async function GET(request: Request) {
    // ១. ពិនិត្យ CRON_SECRET
    const authHeader = request.headers.get('authorization');
    if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
        return new NextResponse('Unauthorized', { status: 401 });
    }

    try {
        // ២. ស្វែងរករូបភាពចាស់ជាង 24 ម៉ោង ដែលនៅមាន tag temp_upload
        const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();

        const result = await cloudinary.search
            .expression(`tags=temp_upload AND created_at<${twentyFourHoursAgo}`)
            .max_results(500)
            .execute();

        const resources = result.resources as CloudinaryResource[];

        if (resources.length === 0) {
            return NextResponse.json({ message: 'គ្មានរូបភាពចាស់ៗត្រូវលុបទេ។' });
        }

        // ៣. លុបរូបភាពជាក្រុម (Batch)
        const publicIds = resources.map((res) => res.public_id);
        const BATCH_SIZE = 100;

        for (let i = 0; i < publicIds.length; i += BATCH_SIZE) {
            const batch = publicIds.slice(i, i + BATCH_SIZE);
            await cloudinary.api.delete_resources(batch, { resource_type: 'image' });
        }

        return NextResponse.json({
            message: `បានលុបរូបភាពចំនួន ${publicIds.length} ដោយជោគជ័យ។`
        });

    } catch (error) {
        console.error('Cleanup error:', error);
        return NextResponse.json({ error: 'មានបញ្ហាក្នុងការសម្អាតរូបភាព។' }, { status: 500 });
    }
}