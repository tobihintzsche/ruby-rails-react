class Api::LeaguesController < ApplicationController
  # Skip CSRF protection for API endpoints
  skip_before_action :verify_authenticity_token
  
  # GET /api/leagues
  def index
    @leagues = League.all.order(tier: :asc)
    render json: @leagues.as_json(include: { clubs: { only: [:id, :name, :logo] } })
  end

  # GET /api/leagues/:id
  def show
    @league = League.find(params[:id])
    render json: @league.as_json(include: { clubs: { except: [:created_at, :updated_at] } })
  rescue ActiveRecord::RecordNotFound
    render json: { error: 'League not found' }, status: :not_found
  end
end
