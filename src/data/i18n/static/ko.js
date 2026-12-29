// 한국어 기본 페이지. 법적 문구는 사이트 운영자의 검토가 필요합니다.
module.exports=function(S){
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const UPDATED=new Date(S.UPDATED+'T00:00:00Z').toLocaleDateString('ko-KR',{year:'numeric',month:'long',day:'numeric',timeZone:'UTC'});
const mail=`<a href="mailto:${S.EMAIL}">${S.EMAIL}</a>`;
const N='pngtosvgconverter.com';

const about={slug:'about-us',type:'AboutPage',about:true,
 title:'소개 | '+N,
 desc:'pngtosvgconverter.com을 누가 운영하는지, 왜 만들었는지, 브라우저에서 동작하는 무료 PNG SVG 변환기가 어떻게 작동하는지, 그리고 저희의 원칙을 알아보세요.',
 h1:N+' 소개',
 lead:'이미지를 깔끔하고 확대해도 깨지지 않는 SVG로 바꿔 주는 무료 도구 모음입니다. 모든 처리가 브라우저 안에서 이루어져 파일이 밖으로 나가지 않습니다.',
 crumb:'소개',
 body:`<h2>이 사이트를 운영하는 사람</h2>
<p><img src="/images/tanveer-abbas.webp" alt="pngtosvgconverter.com 제작자 Tanveer Abbas" width="160" height="160" loading="lazy" style="border-radius:12px;float:left;margin:0 16px 8px 0"></p>
<p>${N}은 <strong>Tanveer Abbas</strong>가 운영하는 독립 웹 도구 프로젝트입니다. Tanveer Abbas는 4년 이상의 경력을 가진 SEO 전문가로, 브라우저에서 동작하는 무료 SVG 도구를 만듭니다. 디자이너, 개발자, 제작자, 그리고 소프트웨어를 설치하지 않고 이미지의 벡터 버전이 필요한 모든 분을 위해 작고 목적이 분명한 그래픽 도구를 만듭니다.</p>
<p>Tanveer Abbas의 <a href="https://www.linkedin.com/in/tanveer-abbas-khan/" rel="noopener" target="_blank">LinkedIn 프로필</a>도 확인해 보세요.</p>
<h2>이 사이트가 있는 이유</h2>
<p>픽셀 이미지를 벡터로 바꾸려면 보통 데스크톱 소프트웨어를 구매하거나 소중한 작업물을 낯선 서버에 업로드해야 합니다. 저희는 더 나은 방법을 원했습니다. 무료이고 빠르며, 조정하는 동안 결과를 보여 주고, 파일을 절대 받지 않는 변환기입니다.</p>
<h2>여기서 할 수 있는 일</h2>
<ul>
<li><strong>이미지에서 SVG로:</strong> PNG, JPG, WebP, GIF, BMP, AVIF 등을 확대·축소 가능한 벡터로 변환합니다. 로고, 아이콘, 선화, 서명, 스캔, 클립아트, 픽셀 아트용 프리셋이 있습니다.</li>
<li><strong>SVG에서 이미지로:</strong> SVG를 PNG, JPG, WebP, PDF 또는 여러 크기가 담긴 ICO로 내보냅니다.</li>
<li><strong>SVG 도구:</strong> SVG 코드를 압축, 최적화, 크기 조절, 자르기, 색상 변경, 검증, 정렬, 최소화, 검사합니다.</li>
</ul>
<p>각 도구에는 전용 페이지가 있으며 <a href="../sitemap/">사이트맵</a>과 <a href="../#all">홈페이지</a>에서 볼 수 있습니다.</p>
<h2>기술은 어떻게 작동하나요</h2>
<p>PNG SVG 변환기는 블랙박스가 아니라 잘 알려진 기법을 사용합니다. 색상은 메디안 컷 팔레트로 줄이고 k-means로 다듬습니다. 각 색상은 겹쳐 쌓는 레이어가 되며, 그 윤곽을 서브픽셀 정밀도의 마칭 스퀘어로 찾아 3차 베지어 곡선에 맞춥니다. 모든 과정이 브라우저에서 이루어집니다.</p>
<h2>저희의 원칙</h2>
<ul>
<li><strong>개인정보 보호가 먼저입니다.</strong> 변환은 기기에서 이루어집니다. 이미지와 SVG 파일은 업로드되지 않습니다. <a href="../privacy/">개인정보 처리방침</a>을 확인하세요.</li>
<li><strong>솔직한 결과.</strong> 벡터는 로고, 아이콘, 일러스트, 선화에 가장 잘 맞습니다. 사진은 스타일화된 포스터화 이미지가 된다는 점을 분명히 밝히고, 파일 크기를 보여 드려 직접 결과를 판단할 수 있게 합니다.</li>
<li><strong>무료이고 간단합니다.</strong> 계정, 워터마크, 일일 한도가 없습니다.</li>
<li><strong>접근성이 좋고 빠릅니다.</strong> 페이지가 가볍고, 휴대폰과 키보드에서 동작하며, 표준 개방형 파일 형식을 사용합니다.</li>
</ul>
<h2>품질과 업데이트</h2>
<p>로고, 아이콘, 일러스트, 스캔한 페이지, 서명, 픽셀 아트를 포함한 내장 샘플로 변환기를 테스트하고, 추적 엔진과 각 페이지의 안내를 계속 개선합니다. 파일에 문제가 있어 보이면 알려 주세요.</p>
<h2>도구를 만들고 테스트하는 방법</h2>
<p>각 도구는 브라우저에서 실행되도록 직접 작성한 JavaScript이므로 파일은 사용자의 기기에서 처리되며 업로드되지 않습니다. 변경 사항을 공개하기 전에 로고, 아이콘, 일러스트, 서명, 스캔, 픽셀 아트를 포함한 내장 샘플 라이브러리로 테스트합니다.</p>
<p>확인 항목에는 노드 수와 파일 크기, 커팅 기기에서 쓸 수 있도록 패스가 닫혀 있는지, 최신 브라우저에서 결과가 어떻게 표시되는지가 포함됩니다. 변환 엔진이 바뀌면 도구 페이지의 가이드와 설정 안내도 그에 맞게 업데이트합니다. 버그나 변환 결과가 좋지 않은 파일을 발견하시면 <a href="../contact-us/">문의 페이지</a>를 통해 알려 주세요.</p>
<h2>문의하기</h2>
<p>질문, 버그 신고, 새 도구 아이디어가 있으신가요? <a href="../contact-us/">문의 페이지</a>를 이용하거나 ${mail}으로 메일을 보내 주세요.</p>`};

const contact={slug:'contact-us',type:'ContactPage',
 title:'문의하기 | '+N,
 desc:'질문, 버그, 기능 제안, 개인정보 관련 요청은 pngtosvgconverter.com으로 문의하세요. 양식으로 메시지를 보내거나 이메일로 직접 연락할 수 있습니다.',
 h1:'문의하기',
 lead:'질문, 버그, 새 도구 아이디어가 있으신가요? 메시지를 보내 주시면 답변드리겠습니다.',
 crumb:'문의하기',
 body:`<p>문제 해결에 가장 도움이 되는 방법은 사용한 페이지, 브라우저와 기기, 기대한 동작을 알려 주시는 것입니다. 특정 이미지가 문제를 일으킨다면 그 이미지를 설명하거나 종류와 크기를 알려 주세요. 기밀 파일은 보내지 마세요.</p>
<form class="cform" data-contact data-endpoint="${esc(S.CONTACT_ENDPOINT)}" data-email="${S.EMAIL}" data-sending="메시지를 보내는 중…" data-success="감사합니다. 메시지를 보냈습니다." data-success-mailto="이메일 앱이 메시지가 작성된 상태로 열립니다. 아무것도 열리지 않으면 ${S.EMAIL}으로 직접 보내 주세요." data-error="죄송합니다. 메시지를 보내지 못했습니다. ${S.EMAIL}으로 직접 이메일을 보내 주세요." data-invalid="이름, 올바른 이메일 주소, 메시지를 입력하세요." novalidate>
<div class="field"><label for="cf-name">이름</label><input id="cf-name" name="name" type="text" autocomplete="name" required maxlength="120"></div>
<div class="field"><label for="cf-email">이메일</label><input id="cf-email" name="email" type="email" autocomplete="email" required maxlength="160"></div>
<div class="field"><label for="cf-msg">메시지</label><textarea id="cf-msg" name="message" rows="7" required maxlength="4000"></textarea></div>
<div class="hp" aria-hidden="true"><label>이 칸은 비워 두세요<input name="website" type="text" tabindex="-1" autocomplete="off"></label></div>
<button class="btn primary lg" type="submit" data-submit>메시지 보내기</button>
<p class="form-status" role="status" aria-live="polite" data-status></p>
</form>
<h2>이메일을 선호하시나요?</h2>
<p>${mail}으로 직접 보내 주세요. 개인정보 관련 요청은 제목에 “개인정보 요청”이라고 적어 주세요.</p>
<p>보통 영업일 기준 며칠 안에 답변드리려고 합니다.</p>`};

const terms={slug:'terms',type:'WebPage',
 title:'이용약관 | '+N,
 desc:'pngtosvgconverter.com 이용약관: 허용되는 사용, 사용자의 파일과 콘텐츠, 보증 부인, 책임 제한, 약관 변경에 대한 안내입니다.',
 h1:'이용약관',
 lead:`최종 업데이트: ${UPDATED}`,
 crumb:'이용약관',
 body:`<p>이 이용약관(이하 “약관”)은 ${N} 및 그 도구(이하 “서비스”)의 이용에 관한 사항을 정합니다. 서비스를 이용하면 이 약관에 동의한 것으로 봅니다. 동의하지 않으면 서비스를 이용하지 마세요.</p>
<h2>1. 서비스</h2>
<p>서비스는 이미지와 SVG 파일을 변환하고 편집하는 무료 온라인 도구를 제공합니다. 도구는 사용자의 웹 브라우저에서 실행됩니다. 저희는 언제든지 기능을 추가, 변경 또는 삭제할 수 있습니다.</p>
<h2>2. 사용자의 파일과 콘텐츠</h2>
<p>처리하는 파일에 대한 모든 권리는 사용자에게 있습니다. 도구에서 연 파일은 기기에서 로컬로 처리되며 저희 서버에 업로드되지 않습니다. 선택한 파일을 사용하고 변환할 권리(저작권과 상표권 포함)가 있는지 확인할 책임은 사용자에게 있습니다.</p>
<h2>3. 허용되는 사용</h2>
<p>타인의 권리 침해, 법률 위반, 서비스 방해 또는 과부하 시도, 보안 점검이나 우회, 다른 사용자에게 피해를 주는 속도로 서비스를 긁어 가는 행위에 서비스를 이용하지 않을 것에 동의합니다.</p>
<h2>4. 출력과 정확성</h2>
<p>래스터 이미지를 벡터로 변환하는 것은 근사입니다. 결과는 원본 이미지와 선택한 설정에 따라 달라지며 원본과 다를 수 있습니다. 특히 인쇄, 제작, 법적 용도로 사용하기 전에 결과를 확인하세요.</p>
<h2>5. 지식재산권</h2>
<p>디자인, 코드, 텍스트, 일러스트를 포함한 서비스는 ${N} 또는 그 라이선스 제공자의 소유이며 관련 법률로 보호됩니다. 허락 없이 서비스 자체를 복제하거나 재판매할 수 없습니다. 이 약관의 어떤 내용도 사용자의 파일 소유권을 저희에게, 또는 서비스 소유권을 사용자에게 이전하지 않습니다.</p>
<h2>6. 보증 부인</h2>
<p>서비스는 “있는 그대로” 및 “제공 가능한 범위에서” 제공되며, 특정 목적에의 적합성, 정확성, 가용성, 비침해를 포함해 명시적이든 묵시적이든 어떠한 보증도 하지 않습니다. 서비스가 중단 없이 또는 오류 없이 작동한다고 보장하지 않습니다.</p>
<h2>7. 책임 제한</h2>
<p>법률이 허용하는 최대 범위에서 ${N}과 그 운영자는 서비스의 이용 또는 이용 불능으로 발생하는 간접적, 부수적, 특별, 결과적 또는 징벌적 손해, 그리고 데이터, 이익, 사업의 손실에 대해 책임지지 않습니다.</p>
<h2>8. 제3자 링크 및 서비스</h2>
<p>서비스에는 제3자 웹사이트로 연결되는 링크가 있을 수 있습니다. 저희는 이를 관리하지 않으며 그 내용이나 운영에 대해 책임지지 않습니다.</p>
<p>이 사이트에 언급된 제3자 제품명(Cricut, Silhouette, Figma, Adobe Illustrator, Canva, Inkscape 등)은 각 소유자의 상표입니다. 호환성을 설명하기 위해서만 언급되며, pngtosvgconverter.com은 해당 회사들과 제휴하거나 승인받은 관계가 아닙니다.</p>
<h2>9. 약관 변경</h2>
<p>저희는 이 약관을 수시로 업데이트할 수 있습니다. 위의 “최종 업데이트” 날짜가 최신 버전을 나타냅니다. 변경 후에도 서비스를 계속 이용하면 업데이트된 약관에 동의한 것으로 봅니다.</p>
<h2>10. 준거법</h2>
<p>이 약관은 법률 충돌 규정과 관계없이 서비스 운영자가 설립된 관할의 법률에 따라 규율됩니다. 사용자 거주 국가의 법률이 부여하는 강행적 소비자 권리는 영향을 받지 않습니다.</p>
<h2>11. 문의</h2>
<p>이 약관에 대한 질문은 ${mail}으로 보내시거나 <a href="../contact-us/">문의 페이지</a>를 이용하세요. <a href="../privacy/">개인정보 처리방침</a>도 함께 확인하세요.</p>`};

const privacy={slug:'privacy',type:'WebPage',
 title:'개인정보 처리방침 | '+N,
 desc:'pngtosvgconverter.com의 데이터 처리 방식: 파일은 브라우저에서 처리되며 업로드되지 않습니다. 저장되는 정보, 쿠키, 제3자, 사용자의 권리에 대한 안내입니다.',
 h1:'개인정보 처리방침',
 lead:`최종 업데이트: ${UPDATED}`,
 crumb:'개인정보 처리방침',
 body:`<p>저희는 사용자의 개인정보를 소중히 여깁니다. 이 방침은 웹사이트와 도구를 이용할 때 ${N}(이하 “저희”)이 어떤 정보를 처리하는지 설명합니다.</p>
<h2>1. 파일은 기기에 남습니다</h2>
<p>이미지 및 SVG 도구는 JavaScript로 웹 브라우저에서 실행됩니다. 놓거나 붙여넣거나 연 파일은 로컬에서 처리되며 저희 서버나 제3자에게 <strong>업로드되지 않습니다</strong>. 저희는 파일을 볼 수 없습니다.</p>
<h2>2. 수집하는 정보</h2>
<ul>
<li><strong>기기에 저장되는 설정.</strong> 밝은 모드와 어두운 모드를 전환하면 사이트가 기억할 수 있도록 선택이 브라우저의 로컬 저장소에 저장됩니다. 이 정보는 기기 밖으로 나가지 않습니다.</li>
<li><strong>보내 주시는 메시지.</strong> 문의 양식을 사용하거나 이메일을 보내시면 제공하신 이름, 이메일 주소, 메시지를 받으며, 답변과 서비스 개선에만 사용합니다.</li>
<li><strong>기술 로그.</strong> 대부분의 웹사이트와 마찬가지로 호스팅 제공업체는 보안과 안정성을 위해 표준 서버 로그(예: IP 주소, 브라우저 종류, 요청한 페이지, 시각)를 보관할 수 있습니다.</li>
</ul>
<h2>3. 쿠키와 분석</h2>
<p>테마 선택(밝게 또는 어둡게)은 브라우저의 로컬 저장소에 저장되어 기기에만 남아 있으며, 저희에게 전송되지 않습니다.</p>
<p>저희는 사이트가 어떻게 사용되는지 파악하기 위해 Google Analytics 4를 사용합니다. Google은 쿠키(예: _ga)를 설정하고 방문한 페이지, 기기 및 브라우저 종류, 대략적인 위치, IP 주소 등의 정보를 수집하며, 이 정보는 Google이 처리합니다. 저희는 이 정보를 집계된 형태로 확인하여 어떤 도구가 사용되는지 파악하고 도구를 개선합니다.</p>
<p>이 사이트는 Google AdSense를 통해 광고를 표시할 수 있습니다. Google을 포함한 제3자 공급업체는 쿠키, 웹 비콘, IP 주소 및 기타 식별자를 사용하여 이 사이트와 다른 웹사이트에 대한 이전 방문을 기반으로 광고를 게재합니다. 광고는 맞춤설정될 수 있으며, 이 사이트에서의 광고 게재 결과로 Google과 그 파트너가 브라우저에 쿠키를 설정하고 읽을 수 있습니다.</p>
<p>맞춤 광고는 <a href="https://adssettings.google.com/">Google 광고 설정</a>과 <a href="https://www.aboutads.info/choices/">aboutads.info</a>의 선택 항목에서 관리할 수 있습니다. 브라우저 설정에서 쿠키를 차단하거나 삭제할 수도 있습니다. 그래도 도구는 작동하지만 테마 선택이 기억되지 않을 수 있습니다.</p>
<p>유럽경제지역, 영국 또는 스위스에 계신 경우, 법률에서 요구할 때 분석 및 광고 쿠키를 설정하기 전에 동의 메시지를 통해 동의를 요청하며, 같은 메시지에서 언제든지 그 동의를 철회하거나 변경할 수 있습니다.</p>
<h2>4. 제3자</h2>
<p>웹사이트는 저희를 대신해 기술적 요청 데이터를 처리하는 호스팅 및 콘텐츠 전송 제공업체를 통해 제공됩니다. Google은 위에 설명한 대로 분석(Google Analytics)과 광고(Google AdSense)를 위한 제3자입니다. 문의 양식이 외부 양식 서비스를 사용하도록 설정된 경우, 해당 서비스가 보내신 메시지를 저희에게 전달하기 위해 처리합니다. 저희는 개인정보를 판매하지 않습니다.</p>
<h2>5. 정보 이용 방법</h2>
<p>위에 설명한 제한적인 정보는 웹사이트의 운영과 보안, 메시지 응답, 도구 개선을 위해 사용합니다. 메시지는 요청을 처리하고 합리적인 기록을 유지하는 데 필요한 기간 동안만 보관합니다.</p>
<h2>6. 사용자의 권리</h2>
<p>거주 지역에 따라(예: GDPR 또는 유사한 법률에 따라) 개인 데이터에 접근하고, 정정·삭제하거나 사용을 제한할 권리, 처리에 이의를 제기할 권리, 거주 지역의 개인정보 보호 당국에 민원을 제기할 권리가 있을 수 있습니다. 저희가 보유한 개인 데이터는 매우 적으므로 대부분의 요청은 쉽게 처리할 수 있습니다.</p>
<h2>7. 아동</h2>
<p>서비스는 13세 미만 아동을 대상으로 하지 않으며, 아동의 개인정보를 의도적으로 수집하지 않습니다.</p>
<h2>8. 보안</h2>
<p>웹사이트는 HTTPS로 제공됩니다. 파일이 업로드되지 않으므로 저희 쪽의 전송이나 저장 위험에 노출되지 않습니다.</p>
<h2>9. 방침 변경</h2>
<p>저희는 이 방침을 업데이트할 수 있습니다. “최종 업데이트” 날짜가 최신 버전을 나타냅니다.</p>
<h2>10. 개인정보 요청 문의</h2>
<p>개인정보와 관련한 모든 질문이나 요청은 제목에 “개인정보 요청”이라고 적어 ${mail}으로 보내시거나 <a href="../contact-us/">문의 페이지</a>를 이용하세요. <a href="../terms/">이용약관</a>도 함께 확인하세요.</p>`};

const notFound={
 title:'페이지를 찾을 수 없습니다 | '+N,
 desc:'찾으시는 페이지를 찾을 수 없습니다. PNG SVG 변환기로 돌아가거나 다른 무료 변환기와 SVG 도구를 둘러보세요.',
 h1:'페이지를 찾을 수 없습니다',
 lead:'열려고 한 페이지가 없거나 이동되었습니다. 다음 위치로 이동해 보세요.',
 body:`<ul class="nf-links">
<li><a href="/ko/">PNG SVG 변환기(홈)</a></li>
<li><a href="/ko/jpg-to-svg-converter/">JPG SVG 변환기</a></li>
<li><a href="/ko/svg-to-png-converter/">SVG PNG 변환기</a></li>
<li><a href="/ko/svg-optimizer/">SVG 최적화 도구</a></li>
<li><a href="/ko/sitemap/">사이트맵: 모든 변환기와 도구</a></li>
<li><a href="/ko/contact-us/">문의하기</a></li>
</ul>`};

const sitemap={title:'사이트맵 | '+N,desc:'pngtosvgconverter.com의 모든 페이지: 무료 이미지 SVG 변환기, SVG 이미지 변환기, SVG 도구, 18개 언어의 홈페이지.',h1:'사이트맵',lead:'pngtosvgconverter.com의 모든 페이지를 한곳에 모았습니다.',crumb:'사이트맵',
 main:'주요 페이지',home:'홈: PNG SVG 변환기',about:'소개',contact:'문의하기',terms:'이용약관',privacy:'개인정보 처리방침',sitemap:'사이트맵',
 gRaster:'이미지 SVG 변환기',gExport:'SVG 이미지 변환기',gUtil:'SVG 도구',gLang:'다른 언어의 홈페이지'};
return {about,contact,terms,privacy,notFound,sitemap};
};
