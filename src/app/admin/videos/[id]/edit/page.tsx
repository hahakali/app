import { VideoForm } from '@/components/admin/video-form';
import { editVideo } from '@/app/actions';
import { getVideoById } from '@/lib/videos';
import { notFound } from 'next/navigation';

export default async function EditVideoPage({ params }: { params: { id: string } }) {
  const video = await getVideoById(params.id);

  if (!video) {
    notFound();
  }

  const editVideoWithId = editVideo.bind(null, params.id);

  return (
    <div className="max-w-2xl mx-auto">
      <VideoForm action={editVideoWithId} video={video} isEdit={true} />
    </div>
  );
}
