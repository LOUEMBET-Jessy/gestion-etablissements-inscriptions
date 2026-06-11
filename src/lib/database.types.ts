export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type AppRole = "super_admin" | "admin_etablissement" | "enseignant" | "etudiant";
export type Sexe = "M" | "F";
export type StatutParcours = "en_cours" | "valide" | "redouble" | "abandonne" | "diplome";
export type StatutInscription = "en_attente" | "validee" | "rejetee";

export type Database = {
  public: {
    Tables: {
      provinces: {
        Row: {
          id: string;
          nom: string;
          chef_lieu: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          nom: string;
          chef_lieu?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          nom?: string;
          chef_lieu?: string | null;
          created_at?: string;
        };
        Relationships: [];
      };
      villes: {
        Row: {
          id: string;
          province_id: string;
          nom: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          province_id: string;
          nom: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          province_id?: string;
          nom?: string;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "villes_province_id_fkey";
            columns: ["province_id"];
            isOneToOne: false;
            referencedRelation: "provinces";
            referencedColumns: ["id"];
          },
        ];
      };
      etablissements: {
        Row: {
          id: string;
          ville_id: string;
          nom: string;
          sigle: string | null;
          type: string | null;
          description: string | null;
          logo_url: string | null;
          site_web: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          ville_id: string;
          nom: string;
          sigle?: string | null;
          type?: string | null;
          description?: string | null;
          logo_url?: string | null;
          site_web?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          ville_id?: string;
          nom?: string;
          sigle?: string | null;
          type?: string | null;
          description?: string | null;
          logo_url?: string | null;
          site_web?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "etablissements_ville_id_fkey";
            columns: ["ville_id"];
            isOneToOne: false;
            referencedRelation: "villes";
            referencedColumns: ["id"];
          },
        ];
      };
      annees_academiques: {
        Row: {
          id: string;
          libelle: string;
          date_debut: string | null;
          date_fin: string | null;
          est_active: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          libelle: string;
          date_debut?: string | null;
          date_fin?: string | null;
          est_active?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          libelle?: string;
          date_debut?: string | null;
          date_fin?: string | null;
          est_active?: boolean;
          created_at?: string;
        };
        Relationships: [];
      };
      filieres: {
        Row: {
          id: string;
          etablissement_id: string;
          nom: string;
          code: string | null;
          niveau: string | null;
          description: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          etablissement_id: string;
          nom: string;
          code?: string | null;
          niveau?: string | null;
          description?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          etablissement_id?: string;
          nom?: string;
          code?: string | null;
          niveau?: string | null;
          description?: string | null;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "filieres_etablissement_id_fkey";
            columns: ["etablissement_id"];
            isOneToOne: false;
            referencedRelation: "etablissements";
            referencedColumns: ["id"];
          },
        ];
      };
      classes: {
        Row: {
          id: string;
          filiere_id: string;
          annee_academique_id: string;
          nom: string;
          niveau: string | null;
          capacite: number | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          filiere_id: string;
          annee_academique_id: string;
          nom: string;
          niveau?: string | null;
          capacite?: number | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          filiere_id?: string;
          annee_academique_id?: string;
          nom?: string;
          niveau?: string | null;
          capacite?: number | null;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "classes_filiere_id_fkey";
            columns: ["filiere_id"];
            isOneToOne: false;
            referencedRelation: "filieres";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "classes_annee_academique_id_fkey";
            columns: ["annee_academique_id"];
            isOneToOne: false;
            referencedRelation: "annees_academiques";
            referencedColumns: ["id"];
          },
        ];
      };
      profiles: {
        Row: {
          id: string;
          role: AppRole;
          nom: string | null;
          prenoms: string | null;
          email: string | null;
          telephone: string | null;
          photo_url: string | null;
          etablissement_id: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          role?: AppRole;
          nom?: string | null;
          prenoms?: string | null;
          email?: string | null;
          telephone?: string | null;
          photo_url?: string | null;
          etablissement_id?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          role?: AppRole;
          nom?: string | null;
          prenoms?: string | null;
          email?: string | null;
          telephone?: string | null;
          photo_url?: string | null;
          etablissement_id?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "profiles_etablissement_id_fkey";
            columns: ["etablissement_id"];
            isOneToOne: false;
            referencedRelation: "etablissements";
            referencedColumns: ["id"];
          },
        ];
      };
      etudiants: {
        Row: {
          id: string;
          matricule: string;
          nom: string;
          prenoms: string;
          date_naissance: string | null;
          lieu_naissance: string | null;
          sexe: Sexe | null;
          photo_url: string | null;
          etablissement_id: string;
          created_at: string;
        };
        Insert: {
          id: string;
          matricule: string;
          nom: string;
          prenoms: string;
          date_naissance?: string | null;
          lieu_naissance?: string | null;
          sexe?: Sexe | null;
          photo_url?: string | null;
          etablissement_id: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          matricule?: string;
          nom?: string;
          prenoms?: string;
          date_naissance?: string | null;
          lieu_naissance?: string | null;
          sexe?: Sexe | null;
          photo_url?: string | null;
          etablissement_id?: string;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "etudiants_etablissement_id_fkey";
            columns: ["etablissement_id"];
            isOneToOne: false;
            referencedRelation: "etablissements";
            referencedColumns: ["id"];
          },
        ];
      };
      enseignants: {
        Row: {
          id: string;
          nom: string;
          prenoms: string;
          email: string | null;
          telephone: string | null;
          specialite: string | null;
          photo_url: string | null;
          etablissement_id: string;
          created_at: string;
        };
        Insert: {
          id: string;
          nom: string;
          prenoms: string;
          email?: string | null;
          telephone?: string | null;
          specialite?: string | null;
          photo_url?: string | null;
          etablissement_id: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          nom?: string;
          prenoms?: string;
          email?: string | null;
          telephone?: string | null;
          specialite?: string | null;
          photo_url?: string | null;
          etablissement_id?: string;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "enseignants_etablissement_id_fkey";
            columns: ["etablissement_id"];
            isOneToOne: false;
            referencedRelation: "etablissements";
            referencedColumns: ["id"];
          },
        ];
      };
      parcours: {
        Row: {
          id: string;
          etudiant_id: string;
          etablissement_id: string;
          filiere_id: string;
          classe_id: string;
          annee_academique_id: string;
          statut: StatutParcours;
          created_at: string;
        };
        Insert: {
          id?: string;
          etudiant_id: string;
          etablissement_id: string;
          filiere_id: string;
          classe_id: string;
          annee_academique_id: string;
          statut?: StatutParcours;
          created_at?: string;
        };
        Update: {
          id?: string;
          etudiant_id?: string;
          etablissement_id?: string;
          filiere_id?: string;
          classe_id?: string;
          annee_academique_id?: string;
          statut?: StatutParcours;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "parcours_etudiant_id_fkey";
            columns: ["etudiant_id"];
            isOneToOne: false;
            referencedRelation: "etudiants";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "parcours_classe_id_fkey";
            columns: ["classe_id"];
            isOneToOne: false;
            referencedRelation: "classes";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "parcours_filiere_id_fkey";
            columns: ["filiere_id"];
            isOneToOne: false;
            referencedRelation: "filieres";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "parcours_annee_academique_id_fkey";
            columns: ["annee_academique_id"];
            isOneToOne: false;
            referencedRelation: "annees_academiques";
            referencedColumns: ["id"];
          },
        ];
      };
      inscriptions: {
        Row: {
          id: string;
          etudiant_id: string;
          classe_id: string;
          annee_academique_id: string;
          date_inscription: string;
          statut: StatutInscription;
          document_url: string | null;
          montant: number | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          etudiant_id: string;
          classe_id: string;
          annee_academique_id: string;
          date_inscription?: string;
          statut?: StatutInscription;
          document_url?: string | null;
          montant?: number | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          etudiant_id?: string;
          classe_id?: string;
          annee_academique_id?: string;
          date_inscription?: string;
          statut?: StatutInscription;
          document_url?: string | null;
          montant?: number | null;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "inscriptions_etudiant_id_fkey";
            columns: ["etudiant_id"];
            isOneToOne: false;
            referencedRelation: "etudiants";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "inscriptions_classe_id_fkey";
            columns: ["classe_id"];
            isOneToOne: false;
            referencedRelation: "classes";
            referencedColumns: ["id"];
          },
        ];
      };
      matieres: {
        Row: {
          id: string;
          filiere_id: string;
          nom: string;
          code: string | null;
          volume_horaire: number | null;
          credits: number | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          filiere_id: string;
          nom: string;
          code?: string | null;
          volume_horaire?: number | null;
          credits?: number | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          filiere_id?: string;
          nom?: string;
          code?: string | null;
          volume_horaire?: number | null;
          credits?: number | null;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "matieres_filiere_id_fkey";
            columns: ["filiere_id"];
            isOneToOne: false;
            referencedRelation: "filieres";
            referencedColumns: ["id"];
          },
        ];
      };
      affectations: {
        Row: {
          id: string;
          classe_id: string;
          matiere_id: string;
          enseignant_id: string | null;
          annee_academique_id: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          classe_id: string;
          matiere_id: string;
          enseignant_id?: string | null;
          annee_academique_id: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          classe_id?: string;
          matiere_id?: string;
          enseignant_id?: string | null;
          annee_academique_id?: string;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "affectations_classe_id_fkey";
            columns: ["classe_id"];
            isOneToOne: false;
            referencedRelation: "classes";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "affectations_matiere_id_fkey";
            columns: ["matiere_id"];
            isOneToOne: false;
            referencedRelation: "matieres";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "affectations_enseignant_id_fkey";
            columns: ["enseignant_id"];
            isOneToOne: false;
            referencedRelation: "enseignants";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "affectations_annee_academique_id_fkey";
            columns: ["annee_academique_id"];
            isOneToOne: false;
            referencedRelation: "annees_academiques";
            referencedColumns: ["id"];
          },
        ];
      };
      cours_documents: {
        Row: {
          id: string;
          affectation_id: string;
          titre: string;
          description: string | null;
          fichier_url: string;
          type_fichier: string | null;
          taille_fichier: number | null;
          date_publication: string;
          created_by: string | null;
        };
        Insert: {
          id?: string;
          affectation_id: string;
          titre: string;
          description?: string | null;
          fichier_url: string;
          type_fichier?: string | null;
          taille_fichier?: number | null;
          date_publication?: string;
          created_by?: string | null;
        };
        Update: {
          id?: string;
          affectation_id?: string;
          titre?: string;
          description?: string | null;
          fichier_url?: string;
          type_fichier?: string | null;
          taille_fichier?: number | null;
          date_publication?: string;
          created_by?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "cours_documents_affectation_id_fkey";
            columns: ["affectation_id"];
            isOneToOne: false;
            referencedRelation: "affectations";
            referencedColumns: ["id"];
          },
        ];
      };
      ministere_info: {
        Row: {
          id: string;
          titre: string;
          contenu: string | null;
          logo_url: string | null;
          updated_at: string;
        };
        Insert: {
          id?: string;
          titre: string;
          contenu?: string | null;
          logo_url?: string | null;
          updated_at?: string;
        };
        Update: {
          id?: string;
          titre?: string;
          contenu?: string | null;
          logo_url?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      app_role: AppRole;
      sexe: Sexe;
      statut_parcours: StatutParcours;
      statut_inscription: StatutInscription;
    };
    CompositeTypes: Record<string, never>;
  };
};

export type Tables<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Row"];
export type TablesInsert<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Insert"];
export type TablesUpdate<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Update"];
