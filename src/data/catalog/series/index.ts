import { BML } from './bml'
import { BUSAN_ROCK } from './busanRock'
import { CDF } from './cdf'
import { FMS } from './fms'
import { GRAND_MINT } from './grandMint'
import { HERO_ROCK } from './heroRock'
import { HERO_ROCK_SEOUL } from './heroRockSeoul'
import { JUMF } from './jumf'
import { LETS_ROCK } from './letsRock'
import { MISTLETOE } from './mistletoe'
import { OUF } from './ouf'
import { PENTAPORT } from './pentaport'
import { SJF } from './sjf'
import { THE_GLOW } from './theGlow'
import { WONDERLIVET } from './wonderlivet'
import type { FestivalSeries } from './types'

export type { FestivalSeries }

/** Every festival code the catalog knows, with what stays the same every year. */
export const SERIES: Readonly<Record<string, FestivalSeries>> = {
  [GRAND_MINT.code]: GRAND_MINT,
  [HERO_ROCK.code]: HERO_ROCK,
  [HERO_ROCK_SEOUL.code]: HERO_ROCK_SEOUL,
  [PENTAPORT.code]: PENTAPORT,
  [JUMF.code]: JUMF,
  [WONDERLIVET.code]: WONDERLIVET,
  [CDF.code]: CDF,
  [BML.code]: BML,
  [SJF.code]: SJF,
  [LETS_ROCK.code]: LETS_ROCK,
  [BUSAN_ROCK.code]: BUSAN_ROCK,
  [THE_GLOW.code]: THE_GLOW,
  [MISTLETOE.code]: MISTLETOE,
  [OUF.code]: OUF,
  [FMS.code]: FMS,
}
