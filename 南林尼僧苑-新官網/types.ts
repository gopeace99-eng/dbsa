import React from 'react';

export enum Language {
  ZH = 'zh',
  EN = 'en',
  JP = 'jp',
  FR = 'fr'
}

export enum ContentType {
  ARTICLE = 'ARTICLE',
  VIDEO = 'VIDEO',
  EBOOK = 'EBOOK',
  PDF = 'PDF',
  AUDIO = 'AUDIO',
  EXTERNAL_LINK = 'EXTERNAL_LINK'
}

export interface ContentItem {
  id: string;
  type: ContentType;
  title: {
    [key in Language]: string;
  };
  description: {
    [key in Language]: string;
  };
  thumbnail: string;
  date: string;
  url?: string;
  tags: string[]; // Used for categorizing into sub-sections like 'Events', 'History', etc.
}

export interface NavItem {
  id: string;
  label: {
    [key in Language]: string;
  };
  icon?: React.ReactNode;
}

export interface Translation {
  [key: string]: {
    [key in Language]: string;
  }
}