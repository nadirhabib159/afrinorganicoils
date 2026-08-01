import { NextResponse } from 'next/server';
import { supabaseAdmin, supabase } from '@/lib/supabase';

function extractYouTubeId(input: string): string {
  if (!input) return 'dQw4w9WgXcQ';
  const trimmed = input.trim();
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = trimmed.match(regExp);
  if (match && match[2].length === 11) {
    return match[2];
  }
  if (trimmed.length === 11) {
    return trimmed;
  }
  return trimmed || 'dQw4w9WgXcQ';
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { action, id, video } = body;
    const db = supabaseAdmin || supabase;

    if (action === 'create') {
      const rawInput = video.video_url || video.video_id || '';
      const extractedId = extractYouTubeId(rawInput);
      const embedUrl = `https://www.youtube.com/embed/${extractedId}`;

      const { data, error } = await db.from('videos').insert([
        {
          title_en: video.title_en || video.title_ur || 'Unani Video Lecture',
          title_ur: video.title_ur || video.title_en || 'یونانی طبی لیکچر',
          video_id: extractedId,
          video_url: video.video_url || embedUrl,
          embed_url: embedUrl,
          description_en: video.description_en || '',
          description_ur: video.description_ur || '',
          category: video.category || 'Unani Video Lectures',
          active: true
        }
      ]).select().single();

      if (error) {
        console.error('Supabase video insert error:', error);
        throw error;
      }
      return NextResponse.json({ success: true, video: data });
    }

    if (action === 'update') {
      const rawInput = video.video_url || video.video_id || '';
      const extractedId = extractYouTubeId(rawInput);
      const embedUrl = `https://www.youtube.com/embed/${extractedId}`;

      const { data, error } = await db.from('videos').update({
        title_en: video.title_en || video.title_ur,
        title_ur: video.title_ur || video.title_en,
        video_id: extractedId,
        video_url: video.video_url || embedUrl,
        embed_url: embedUrl,
        description_en: video.description_en || '',
        description_ur: video.description_ur || '',
        category: video.category || 'Unani Video Lectures',
        active: true
      }).eq('id', id).select().single();

      if (error) {
        console.error('Supabase video update error:', error);
        throw error;
      }
      return NextResponse.json({ success: true, video: data });
    }

    if (action === 'delete') {
      const { error } = await db.from('videos').delete().eq('id', id);
      if (error) throw error;
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ success: false, error: 'Invalid action' }, { status: 400 });
  } catch (err: any) {
    console.error('Admin Videos API error:', err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
