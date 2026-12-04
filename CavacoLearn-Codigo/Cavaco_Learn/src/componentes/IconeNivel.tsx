import { BookOpen, GraduationCap, Music, Star } from 'lucide-react-native';
import { colors } from '../theme';

export const OPCOES_ICONE_NIVEL = [
  { valor: 'music', rotulo: 'Música' },
  { valor: 'book', rotulo: 'Livro' },
  { valor: 'graduation', rotulo: 'Aprendizado' },
  { valor: 'star', rotulo: 'Destaque' },
] as const;

type IconeNivelProps = {
  nome?: string;
  tamanho?: number;
  cor?: string;
};

export default function IconeNivel({
  nome,
  tamanho = 20,
  cor = colors.icons,
}: IconeNivelProps) {
  switch (nome) {
    case 'music':
      return <Music size={tamanho} color={cor} />;
    case 'book':
      return <BookOpen size={tamanho} color={cor} />;
    case 'graduation':
      return <GraduationCap size={tamanho} color={cor} />;
    case 'star':
      return <Star size={tamanho} color={cor} />;
    default:
      return null;
  }
}
