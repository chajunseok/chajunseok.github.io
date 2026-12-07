import { useTranslation } from 'react-i18next';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/ui';
import { skillGroups } from '../model/skills';

/** 분류 탭 아래에 기술 이름과 실제로 쓴 방식을 한 줄씩 나열한다. */
export function SkillBoard() {
  const { t } = useTranslation();

  return (
    <Tabs defaultValue={skillGroups[0].id}>
      <TabsList aria-label={t('skill.label')}>
        {skillGroups.map((group) => (
          <TabsTrigger key={group.id} value={group.id}>
            {t(`skill.group.${group.id}`)}
          </TabsTrigger>
        ))}
      </TabsList>
      {skillGroups.map((group) => (
        <TabsContent key={group.id} value={group.id}>
          <dl className="divide-border border-border divide-y border-y">
            {group.skills.map((skill) => (
              <div key={skill.name} className="grid gap-1 py-4 sm:grid-cols-[14rem_1fr] sm:gap-6">
                <dt className="font-semibold">{skill.name}</dt>
                <dd className="text-muted-foreground text-sm leading-relaxed">{skill.description}</dd>
              </div>
            ))}
          </dl>
        </TabsContent>
      ))}
    </Tabs>
  );
}
