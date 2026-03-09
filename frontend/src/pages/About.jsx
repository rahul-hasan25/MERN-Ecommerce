import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const About = () => {
  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={'ABOUT'} text2={'US'} />
      </div>

      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img className='w-full md:max-w-[450px]' src={assets.about_img} alt="" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
          <p>When someone wants to learn more about you or your business, the About Us page is what they’re most likely going to seek out. It may go by different labels—About, Story, Mission—but they serve the same purpose: to be the place where a brand can say, “This is who we are.” Every business has an origin story worth telling, and usually one that justifies why you do business and have clients.</p>
          <p>Some centennial enterprises have pages of content that can fit in this section, while startups can tell the story of how the company was born, its challenges, and its vision for the future.</p>
          <b className='text-gray-800'>Our Mission</b>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut ducimus iusto nam eius cumque enim natus placeat soluta nihil error reprehenderit quod distinctio quibusdam ratione, maxime debitis eaque, vitae dolores!</p>
        </div>
      </div>

      <div className='text-xl py-4'>
        <Title text1={'WHY'} text2={'CHOOSE US'} />
      </div>

      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Quality Assurance:</b>
          <p className='text-gray-600'>Enim cum ex libero vero quos illum at incidunt.Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis consequatur aspernatur voluptatum aut, provident quidem cum eaque culpa blanditiis reiciendis molestias cupiditate assumenda quis. Possimus molestias delectus repudiandae cum maiores.</p>
        </div>

        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Convenience:</b>
          <p className='text-gray-600'>Enim cum ex libero vero quos illum at incidunt.Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis consequatur aspernatur voluptatum aut, provident quidem cum eaque culpa blanditiis reiciendis molestias cupiditate assumenda quis. Possimus molestias delectus repudiandae cum maiores.</p>
        </div>

        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Exceptional Customer Service:</b>
          <p className='text-gray-600'>Enim cum ex libero vero quos illum at incidunt.Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis consequatur aspernatur voluptatum aut, provident quidem cum eaque culpa blanditiis reiciendis molestias cupiditate assumenda quis. Possimus molestias delectus repudiandae cum maiores.</p>
        </div>
      </div>

      <NewsletterBox />

    </div>
  )
}

export default About
