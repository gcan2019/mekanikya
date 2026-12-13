import { execFileSync } from 'node:child_process';

function git(...args) {
  return execFileSync('git', args, { encoding: 'utf8' }).trim();
}

try {
  git('fetch', 'origin', 'main');
} catch (error) {
  console.error('HATA: origin/main güncelliği kontrol edilemedi (`git fetch origin main`).');
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
}

const localHead = git('rev-parse', 'HEAD');
const remoteHead = git('rev-parse', 'origin/main');

let isAncestor = true;
try {
  execFileSync('git', ['merge-base', '--is-ancestor', 'origin/main', 'HEAD'], { stdio: 'ignore' });
} catch {
  isAncestor = false;
}

if (!isAncestor) {
  const missingFromLocal = git('rev-list', '--oneline', 'HEAD..origin/main');
  console.error('ENGEL: Yerel çalışma kopyası güncel GitHub origin/main dalındaki değişiklikleri içermiyor!');
  console.error(`Yerel HEAD   : ${localHead}`);
  console.error(`origin/main  : ${remoteHead}`);
  console.error('Yerelde eksik olan origin/main commitleri:');
  console.error(missingFromLocal || '(yok)');
  console.error('Önce commit edilmemiş yerel değişiklikleri koruyarak origin/main ile birleştirme yapın.');
  process.exit(1);
}

const aheadCommits = git('rev-list', '--oneline', 'origin/main..HEAD');
console.log(`OK: Yerel HEAD (${localHead.slice(0, 7)}) güncel origin/main (${remoteHead.slice(0, 7)}) commitlerini içeriyor.`);
if (aheadCommits) {
  console.log('Yerelde origin/main ötesinde bulunan commitler:\n' + aheadCommits);
}
