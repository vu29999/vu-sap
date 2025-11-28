"use client";

import { Card } from "@/components/Card";

const CardExamples = () => {
  return (
    <div className="space-y-8 p-4">
      <h1 className="mb-4 text-2xl font-bold">Card Component Examples</h1>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <h2 className="mb-2 text-xl font-semibold">Default Card</h2>
          <Card
            title="TEST서버에서만 BDC 결과가 표시되지 않습니다.."
            date="2025.00.00"
            description="안녕하세요. 코딩을 하다가 이상한 점이 발견되서 문의드립니다. 통합한 로직에 BDC가 운영서버에서는 정상적인 TEST서버에서는 되질 않습니다... 머릿브리프 감지가 이어질선이 발생되었는데 BDC에 올려야하를까요?"
            tag="테스트"
            viewCount={10}
            commentCount={10}
            likeCount={10}
          />
        </div>

        <div>
          <h2 className="mb-2 text-xl font-semibold">Horizontal Card</h2>
          <Card
            variant="horizontal"
            title="TEST서버에서만 BDC 결과가 표시되지 않습니다.."
            date="2025.00.00"
            description="안녕하세요. 코딩을 하다가 이상한 점이 발견되서 문의드립니다. 통합한 로직에 BDC가 운영서버에서는 정상적인 TEST서버에서는 되질 않습니다..."
            tag="테스트"
            viewCount={10}
            commentCount={10}
            likeCount={10}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <h2 className="mb-2 text-xl font-semibold">Compact Card</h2>
          <Card
            variant="compact"
            title="TEST서버에서만 BDC 결과가 표시되지 않습니다.."
            date="2025.00.00"
            description="안녕하세요. 코딩을 하다가 이상한 점이 발견되서 문의드립니다."
            tag="테스트"
            viewCount={10}
            commentCount={10}
          />
        </div>

        <div>
          <h2 className="mb-2 text-xl font-semibold">Card with Custom Tag</h2>
          <Card
            title="TEST서버에서만 BDC 결과가 표시되지 않습니다.."
            date="2025.00.00"
            tagElement={
              <div className="mt-3">
                <span className="rounded bg-blue-100 px-2 py-1 text-xs text-blue-700">
                  #테스트
                </span>
              </div>
            }
            viewCount={10}
          />
        </div>
      </div>

      <div>
        <h2 className="mb-2 text-xl font-semibold">Active/Highlighted Card</h2>
        <Card
          title="TEST서버에서만 BDC 결과가 표시되지 않습니다.."
          date="2025.00.00"
          description="안녕하세요. 코딩을 하다가 이상한 점이 발견되서 문의드립니다. 통합한 로직에 BDC가 운영서버에서는 정상적인 TEST서버에서는 되질 않습니다..."
          tag="테스트"
          viewCount={10}
          commentCount={10}
          likeCount={10}
          isActive={true}
        />
      </div>

      <div className="mt-8">
        <h2 className="mb-2 text-xl font-semibold">Card with Colored Tag</h2>
        <div className="max-w-md">
          <Card
            title="TEST서버에서만 BDC 결과가 표시되지 않습니다.."
            date="2025.00.00"
            description="안녕하세요. 코딩을 하다가 이상한 점이 발견되서 문의드립니다."
            tagElement={
              <div className="mt-3">
                <span className="rounded bg-green-100 px-2 py-1 text-xs text-green-700">
                  #해결됨
                </span>
              </div>
            }
            viewCount={10}
            commentCount={10}
          />
        </div>
      </div>

      <div className="mt-8">
        <h2 className="mb-2 text-xl font-semibold">Card with avatar</h2>
        <div className="max-w-md">
          <Card
            variant="social"
            username="노태완"
            title="User Post Title"
            date="2025.01.00"
            avatarUrl="/path/to/avatar.jpg" // This will show a placeholder if the path is invalid
            description="TEST서비스에선 BDC 결과가 표시되지 않습니다. 인사하세요. 모습을 떠나지 이상한 꼴이 발견되서 모양새가 관리되니다. 현장에 모습에 BDC가 고정쇠 비하면 보다는데 TEST서비스에선 발견 않습니다…. 비글로락다 감지가 이양봉하."
            viewCount={10}
            commentCount={10}
            likeCount={10}
          />
        </div>
      </div>

      <div className="mt-8">
        <h2 className="mb-2 text-xl font-semibold">Featured Card</h2>
        <div className="max-w-md">
          <Card
            variant="featured"
            title="Fiori Custom App에서 OData 바인딩 오류 해결 방법"
            date="2025.00.00"
            description="Fiori 앱에서 OData 바인딩 중 property not found 오류가 발생합니다. 정의한 모델에는 값이 있는데 화면에서 못 불러오고 있습니다. 혹시 metadata 관련 개선 아이디어 있을까요?"
            tag="해결"
            viewCount={10}
            commentCount={10}
            likeCount={10}
          />
        </div>
      </div>
    </div>
  );
};

export default CardExamples;
