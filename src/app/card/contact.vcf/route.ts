import { site } from '@/lib/site';

export function GET() {
  const vcard = ['BEGIN:VCARD','VERSION:3.0','FN:' + site.name,'N:;' + site.name + ';;;','ORG:' + site.name,'TEL;TYPE=WORK,VOICE:' + site.tel,'EMAIL;TYPE=WORK:' + site.email,'URL:' + site.url,'END:VCARD',''].join('\r\n');
  return new Response(vcard, { headers: { 'Content-Type': 'text/vcard; charset=utf-8', 'Content-Disposition': 'attachment; filename="Infinity-Growth-Tech.vcf"' } });
}
