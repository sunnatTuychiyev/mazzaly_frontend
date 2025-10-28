
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Expert } from "@/data/experts";
import { Link } from "react-router-dom";
import { useTranslation } from "@/contexts/TranslationContext";

interface ExpertCardProps {
  expert: Expert;
}

const ExpertCard = ({ expert }: ExpertCardProps) => {
  const { t } = useTranslation();

  return (
    <Card className="overflow-hidden h-full hover:shadow-lg transition-all duration-300">
      <div className="aspect-square w-full overflow-hidden">
        <img
          src={expert.photo}
          alt={expert.name}
          className="w-full h-full object-cover"
        />
      </div>
      <CardContent className="p-6">
        <div className="space-y-3">
          <div>
            <h3 className="font-serif font-bold text-xl mb-1">{expert.name}</h3>
            <p className="text-primary font-medium text-sm">{expert.specialization}</p>
          </div>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {expert.shortBio}
          </p>
          <div className="text-xs text-muted-foreground">
            {t('experts.experience')}: {expert.experience}
          </div>
        </div>
      </CardContent>
      <CardFooter className="px-6 py-4 border-t">
        <div className="flex gap-2 w-full">
          <Button asChild variant="outline" className="flex-1">
            <Link to={`/expert/${expert.id}`}>
              {t('experts.viewProfile')}
            </Link>
          </Button>
          <Button asChild className="flex-1">
            <Link to={`/consultation-request/${expert.id}`}>
              {t('experts.requestConsultation')}
            </Link>
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
};

export default ExpertCard;
