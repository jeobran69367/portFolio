"use client"
import FadeIn from './FadeIn'
import ProjectCard from './ProjectCard'

type Props = {
  id: string
  title: string
  description?: string
  thumbnail?: string
  tags?: string[]
}

export default function ProjectCardWrapper({ id, title, description, thumbnail, tags }: Props) {
  return (
    <FadeIn>
      <ProjectCard id={id} title={title} description={description} thumbnail={thumbnail} tags={tags} />
    </FadeIn>
  )
}
