import { VideoForm } from '@/components/admin/video-form';
import { addVideo } from '@/app/actions';

export default function NewVideoPage() {
  return (
    <div className="max-w-2xl mx-auto">
      <VideoForm action={addVideo} />
    </div>
  );
}
