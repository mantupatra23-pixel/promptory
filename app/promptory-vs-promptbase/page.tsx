import { permanentRedirect } from 'next/navigation';

export default function RedirectPage() {
  permanentRedirect('/compare/promptory-vs-promptbase');
}
