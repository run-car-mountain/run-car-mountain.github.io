---
title: 'Making slide visuals with generative AI and Segment Anything'
description: 'A practical workflow for generating custom illustrations, removing their backgrounds, and placing them on presentation slides.'
summary: 'Generate a custom illustration, isolate the subject with Segment Anything, and use it in a presentation slide.'
date: 2024-02-23
draft: false
toc: true
cover:
  image: "images/slide_with_image.png"
  alt: "Title slide with an illustration of a glass office building"
  hiddenInSingle: true
tags: 
  - GenAI
  - productivity
  - presentations
---


To make a custom visual for a presentation, I generate an illustration, isolate the subject with Segment Anything, and place the cutout on the slide. Here’s the workflow I used for an example about AI in insurance.

I first used image models to make imaginary landscapes and futuristic cityscapes. By the time Midjourney V3 and V4 came out, the results looked useful for work too, a long way from the pixelated experiments I remember from 2016 and 2017.[^ganexample]

## Choosing the GenAI model

While **Midjourney** often provides more aesthetic (cooler) images with very diverse art styles, I found **DALL·E 2** from OpenAI to be a lot more reliable in following the given instructions for my use cases (the difference is smaller with Midjourney V6).
This is doubly important to quickly create images that are supposed to express a very specific idea or concept. 
As added benefit, it can, at least semi-reliably, incorporate text into the images .
While it might require a few tries, it generally seems to work.

## An example for an insurance presentation {#example-use-case}

I made these two illustrations with variations on the same prompt. Both gave me something specific to the presentation that I could use in place of a stock icon.

**Prompt**

> *Create the image of a futuristic insurance building. It has glass walls. In the inside can be seen a large digital brain that represents an AI that enhances the decisions of the firm. The interior should look modern and cozy, as is typical for a modern tech company. Perspective from outside looking in. On the top of the building is a sign that says "Super Insurance". Make sure that it is a perspective from outside overlooking the whole building.*

**Generated images**
{{< images-side-by-side "images/futuristic_insurance_building_1.png" "First generated illustration of an insurance office" "images/futuristic_insurance_building_2.png" "Second generated illustration of an insurance office" >}}

## Removing the background

To effectively use these images in a presentation, we typically want to remove the background. 
While this might be trivial for an experienced photoshop user, I never really got into that.
However, I found **[Segment Anything](https://segment-anything.com/)** which **Meta** open sourced recently really works wonders for exactly this use case. 
For me, it really opened up a bit more creative space when it comes to giving presentations more visual appeal.
In addition, since it gives so much control over the images, it possibly allows replacing more bullet points with expressive and straight to the point pictures.

### Prompting with segmentation in mind

It pays off to keep in mind that you want to segment the image later on already when writing the prompt.
Sometimes the task can be simplified drastically by specifying stuff like: `XYZ in front of white background`

### Using Segment Anything

The UI that Meta AI provides for the demo already seems to be sufficient for the use cases I am thinking about.
However, since this demo may not be used for commercial purposes, I hope that a mature web app is created soon.
This [hugging face space](https://huggingface.co/spaces/Xenova/segment-anything-web) also provides the model but the usability is comparable yet.
I am assuming that this functionality will be integrated into a variety of web apps that provide image editing services rather soon.

This image shows the positive (green) and negative (red) markers that you can use to mark the outline of the object.
Due to the pattern recognition embedded into the model, in many cases only few markers are even necessary.

{{< image-resize src="images/segment_anything_workflow.png" alt="Segment Anything interface with green and red selection points" width="60%" >}}

**Cropped Image on Presentation Slide**
{{< image-resize src="images/slide_with_image.png" alt="Presentation title slide with the isolated office building illustration" width="70%" >}}

<span id="links"></span>
[^ganexample]: https://blog.research.google/2017/04/teaching-machines-to-draw.html?m=1

