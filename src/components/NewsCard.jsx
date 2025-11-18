import React, { useState } from 'react';
import noPhotoImg from '../assets/no_photo.png';
import { ArrowRight } from 'lucide-react';

const NewsCard = ({ article }) => {
  const [imgError, setImgError] = useState(false);

  const { urlToImage, source, title, description, url } = article;
  return (
    <div className='rounded-xl shadow-md hover:shadow-xl transition-shadow overflow-hidden'>
      <img
        src={imgError || !urlToImage ? noPhotoImg : urlToImage}
        alt={title}
        className='w-full h-48 object-cover'
        onError={() => setImgError(true)}
      />

      <div className='flex flex-col gap-2 p-4 h-[220px]'>
        <h3 className='font-bold text-lg line-clamp-2'>{title}</h3>
        <span className='text-gray-600 text-sm line-clamp-3'>{description}</span>
        <span className='flex-1' />
        <span className='text-sm text-blue-600 font-semibold'>{source.name}</span>
        <div className='group flex items-center gap-0.5 cursor-pointer'>
          <a
            href={url}
            target='_blank'
            rel='noopener noreferrer'
            className='text-blue-500 hover:text-blue-700 font-semibold text-sm inline-flex items-center gap-1 group'
          >
            Read more
            <ArrowRight className='w-4 h-4 text-blue-500 group-hover:text-blue-700' />
          </a>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
