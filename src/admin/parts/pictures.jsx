import { useState } from 'react'
import { Picture } from '../../components/picture.jsx'
import { PictureDialog } from '../picture-dialog.jsx'
import { FileButton, UploadList } from '../upload-list.jsx'
import { useUploads } from '../use-uploads.js'

function PictureButton({ picture, isMain, hasWords, onClick }) {
  return (
    <button type="button" onClick={onClick} className="group block w-full text-left">
      <span className="relative block overflow-hidden rounded-sm bg-sky">
        <Picture
          image={picture}
          sizes={isMain ? '(min-width: 640px) 24rem, 66vw' : '(min-width: 640px) 12rem, 33vw'}
          className="aspect-3/4 w-full transition-opacity group-hover:opacity-85"
        />
        {isMain && (
          <span className="absolute bottom-0 left-0 bg-leaf px-3 pt-1.5 pb-1 leading-none font-semibold text-night">
            Main picture
          </span>
        )}
      </span>
      {!hasWords && <span className="mt-1 block text-base leading-tight font-semibold text-brick">Say what is in it</span>}
    </button>
  )
}

// Changes here are saved at once, one by one.
export function Pictures({ project }) {
  const { slug, name, pictures, cover_image_id: coverId, gallery_ids: gallery } = project
  const [openId, setOpenId] = useState(null)
  const uploads = useUploads()
  const shown = [coverId, ...gallery].map((id) => pictures.find((picture) => picture.id === id)).filter(Boolean)
  const open = shown.find(({ id }) => id === openId)

  return (
    <div className="grid gap-6">
      <p className="max-w-2xl text-lg text-muted">
        The main picture is on every card and at the top of the page. Tap a picture to change its place or its words.
      </p>
      <FileButton
        onPick={(files) =>
          uploads.start(files.map((file) => ({ file, path: `/projects/${slug}/pictures`, fields: { alt: name } })))
        }
      >
        Add pictures
      </FileButton>
      <UploadList uploads={uploads} />
      {shown.length === 0 && <p className="text-lg">No pictures yet. The first one becomes the main picture.</p>}
      <ul className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 sm:gap-4">
        {shown.map((picture) => {
          const isMain = picture.id === coverId
          return (
            <li key={picture.id} className={isMain ? 'col-span-2 row-span-2' : ''}>
              <PictureButton
                picture={picture}
                isMain={isMain}
                hasWords={picture.alt !== name}
                onClick={() => setOpenId(picture.id)}
              />
            </li>
          )
        })}
      </ul>
      {open && <PictureDialog key={open.id} project={project} picture={open} onClose={() => setOpenId(null)} />}
    </div>
  )
}
