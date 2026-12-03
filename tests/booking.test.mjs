import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const source=await readFile('src/lib.ts','utf8');
const {externalUrl,whatsappUrl}=await import('data:text/javascript,'+encodeURIComponent(source.replaceAll(':string','')));
test('booking configuration rejects missing, fake and executable links',()=>{for(const value of ['', 'YOUR_MFAROBOOKING_URL','javascript:alert(1)','http://example.com'])assert.equal(externalUrl(value),null);assert.equal(externalUrl('https://example.com/book'),'https://example.com/book');});
test('WhatsApp links need valid international numbers and carry the enquiry',()=>{assert.equal(whatsappUrl(''),null);assert.equal(whatsappUrl('abc'),null);assert.match(whatsappUrl('+27 82 123 4567'),/^https:\/\/wa.me\/27821234567\?text=Hello/);});
