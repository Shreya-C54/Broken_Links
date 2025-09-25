export interface Link {
  linkId: number;
  url: string;
  type: string;
  status: string;
  lastCheckedAt: string;
}

export interface LinkCreateDto {
  url: string;
  type: string;
}
