class League < ApplicationRecord
  has_many :clubs, dependent: :destroy
  
  validates :name, presence: true, uniqueness: true
  validates :tier, presence: true, numericality: { only_integer: true, greater_than: 0 }
end
