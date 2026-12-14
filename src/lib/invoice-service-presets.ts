import type {Brand,Item} from '@/lib/invoices';
type Preset=Pick<Item,'description'|'sac'|'rateBps'>;
const service=(description:string,sac:string):Preset=>({description,sac,rateBps:1800});
// Suggested classifications, not a determination of tax liability.
// GST Council scheme: https://gstcouncil.gov.in/en/node/960
export const servicePresets:Record<Brand,Preset[]>={
 'Infinity Growth Tech':[service('Website design and development','998314'),service('Software and application development','998314'),service('IT consultation and support','998313'),service('Digital advertising services','998361'),service('Marketing management consulting','998311'),service('Business consultancy','998312')],
 'EvoLeveX':[service('Personal development coaching (structured training)','999293'),service('Commercial mentoring and training','999293')],
 'Vidya Infinity':[service('Educational counselling and support','999299'),service('Study abroad educational support','999299'),service('IELTS and language coaching','999293'),service('Career coaching (structured training)','999293')],
 'Brick Infinity':[],
 'Infinity Global Advisory':[service('Business consultancy','998312'),service('Management consulting','998311')]
};
