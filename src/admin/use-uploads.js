import { useState } from 'react'
import { useRevalidator } from 'react-router'
import { uploadForm } from './client.js'
import { PictureError, pictureForm } from './shrink-picture.js'

let lastId = 0

const send = async ({ file, path, fields }) => uploadForm(path, await pictureForm(file, fields))

// Sends photos one after the other. `jobs` are the ones on their way: { id, preview, name, problem }.
// A job without a problem is waiting or being sent, and disappears once it is saved.
export function useUploads() {
  const [jobs, setJobs] = useState([])
  const { revalidate } = useRevalidator()

  const setProblem = (id, problem) =>
    setJobs((current) => current.map((job) => (job.id === id ? { ...job, problem } : job)))

  function drop(job) {
    URL.revokeObjectURL(job.preview)
    setJobs((current) => current.filter(({ id }) => id !== job.id))
  }

  async function run(list) {
    for (const job of list) {
      const problem = await send(job).catch((error) =>
        error instanceof PictureError ? error.message : 'Not sent. Try again.',
      )
      if (problem) {
        setProblem(job.id, problem)
      } else {
        await revalidate()
        drop(job)
      }
    }
  }

  return {
    jobs,
    isSending: jobs.some(({ problem }) => !problem),
    // `list` is [{ file, path, fields }]
    start(list) {
      const added = list.map((job) => ({
        ...job,
        id: ++lastId,
        name: job.file.name,
        preview: URL.createObjectURL(job.file),
        problem: null,
      }))
      setJobs((current) => [...current, ...added])
      run(added)
    },
    retry(job) {
      setProblem(job.id, null)
      run([job])
    },
    drop,
  }
}
