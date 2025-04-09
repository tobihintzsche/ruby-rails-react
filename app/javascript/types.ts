export interface League {
  id: number;
  name: string;
  tier: number;
  clubs?: Club[];
  created_at?: string;
  updated_at?: string;
}

export interface Club {
  id: number;
  name: string;
  founded: number;
  city: string;
  stadium: string;
  logo: string;
  league_id: number;
  league?: League;
  created_at?: string;
  updated_at?: string;
}
