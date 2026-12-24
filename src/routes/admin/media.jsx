import { useState } from 'react'
import { useSearchParams } from 'react-router'
import { adminGet, adminMeta, saveForm } from '../../admin/client.js'
import { MediaDialog } from '../../admin/media-dialog.jsx'
import { MediaTabs } from '../../admin/media-tabs.jsx'
import { PhotoForm } from '../../admin/photo-form.jsx'
import { SamplesNote } from '../../admin/samples-note.jsx'
import { FileButton, UploadList } from '../../admin/upload-list.jsx'
import { useUploads } from '../../admin/use-uploads.js'
import { VideoForm } from '../../admin/video-form.jsx'
import { Button } from '../../components/button.jsx'
import { Icon } from '../../components/icon.jsx'
import { Picture } from '../../components/picture.jsx'
import { longDate } from '../../config/dates.js'

export const meta = adminMeta('Photos and videos')

export const clientLoader = ({ request }) => adminGet(request, '/media')

export async function clientAction({ request }) {
  const { method, path, body } = await request.json()
  return saveForm(method, path, body)
}

const tabs = [
  { key: 'photos', kind: 'site_photo', title: 'Site photos' },
  { key: 'videos', kind: 'video', title: 'Videos' },
]

function Cards({ items, projects, onOpen }) {
  const cover = ({ image, project }) => {
    const { cover_image_id: id, pictures } = projects.find(({ slug }) => slug === project.slug) ?? { pictures: [] }
    return image ?? pictures.find((picture) => picture.id === id)
  }
  return (
    <ul className="grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4">
      {items.map((item) => (
        <li key={item.id}>
          <button type="button" onClick={() => onOpen(item.id)} className="group block w-full text-left">
            <span className={`relative block overflow-hidden rounded-sm bg-sky ${item.kind === 'video' ? 'aspect-video' : 'aspect-4/5'}`}>
              {cover(item) && (
                <Picture
                  image={cover(item)}
                  sizes="(min-width: 1024px) 18rem, (min-width: 640px) 30vw, 45vw"
                  className="size-full transition-opacity group-hover:opacity-85"
                />
              )}
              {item.kind === 'video' && (
                <span className="absolute bottom-2 left-2 grid size-10 place-items-center rounded-sm bg-leaf text-night">
                  <Icon name="play" />
                </span>
              )}
            </span>
            <span className="mt-2 block leading-snug font-semibold group-hover:text-indigo">{item.title}</span>
            <span className="block text-base leading-snug text-muted">
              {[item.project.name, longDate(item.taken_on)].filter(Boolean).join(', ')}
            </span>
          </button>
        </li>
      ))}
    </ul>
  )
}

export default function Media({ loaderData: { items, projects } }) {
  const [params] = useSearchParams()
  const [picked, setPicked] = useState(null) // photos waiting for their words
  const [isAddingVideo, setIsAddingVideo] = useState(false)
  const [openId, setOpenId] = useState(null)
  const uploads = useUploads()

  const tab = tabs.find(({ key }) => key === params.get('show')) ?? tabs[0]
  const isVideos = tab.key === 'videos'
  const shown = items.filter(({ kind, is_sample: isSample }) => kind === tab.kind && !isSample)
  // In the panel the newest photo comes first, because that is the one somebody is looking for.
  const sorted = isVideos ? shown : shown.toReversed()
  const open = items.find(({ id }) => id === openId)
  const samples = items.filter(({ kind, is_sample: isSample }) => kind === tab.kind && isSample).length

  return (
    <>
      <MediaTabs current={tab.key} />
      <h1 className="display text-4xl text-indigo lg:text-5xl">{tab.title}</h1>
      {projects.length === 0 ? (
        <p className="mt-7 text-lg">Add a project first. Every photo and video belongs to a building.</p>
      ) : (
        <div className="mt-7 grid max-w-3xl gap-5">
          {!isVideos && !picked && <FileButton onPick={setPicked}>Add site photos</FileButton>}
          {!isVideos && picked && (
            <PhotoForm
              files={picked}
              projects={projects}
              onCancel={() => setPicked(null)}
              onSend={(list) => {
                uploads.start(list)
                setPicked(null)
              }}
            />
          )}
          {isVideos && !isAddingVideo && (
            <div>
              <Button icon="plus" onClick={() => setIsAddingVideo(true)}>
                Add a video
              </Button>
            </div>
          )}
          {isVideos && isAddingVideo && (
            <div className="rounded-sm bg-sky/60 p-5 sm:p-7">
              <VideoForm
                projects={projects}
                onDone={() => setIsAddingVideo(false)}
                onCancel={() => setIsAddingVideo(false)}
              />
            </div>
          )}
          <UploadList uploads={uploads} />
        </div>
      )}
      <div className="mt-8">
        {sorted.length > 0 ? (
          <Cards items={sorted} projects={projects} onOpen={setOpenId} />
        ) : (
          <p className="text-lg text-muted">
            {isVideos ? 'No videos yet.' : 'No site photos yet. The best ones show the same view, month after month.'}
          </p>
        )}
      </div>
      <SamplesNote key={tab.key} count={samples} one="empty place" many="empty places" path={`/media/samples/${tab.kind}`} />
      {open && <MediaDialog key={open.id} item={open} projects={projects} onClose={() => setOpenId(null)} />}
    </>
  )
}
