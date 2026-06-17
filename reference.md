# Checkpoints wether you choose reference or embedding
------------------------------------------------

1.Simplicity: ...simpler data model
2.go together: ...have a "has-a", "contains"," or similer relationships"...
3.Query Atomicity: does the query the pieces of information together?
4.update Complexity: are the pieces of info updated together?
5.Archival: should the pieces of information be archived at the same time?
6.cardinality: is there a high cardinality in the child side of the relationship?
7.data duplication: does the data duplication be too complicated to manage and undesired?
8.Document size: would the combined size of the piece of info take too much memory or transfer bandwidth for the application?
9.Document Growth: would the embedded piece grow without bound?
10.workload: are the info written at different times in a write-heavy workload?
11.Individuality: for the child side of the relationship, can the pieces exist by themselves without a parent?

-------------

Embed data

- Atomic operations
- Fast reads

Reference data

- Optimizing for different access patterns
- managing large datasets

.............

# High Availablity:
Protects against failures

# Backups:
Protect against data loss

# Monitoring:
Provides visiblity to manage all

............


mongoDB provides 

- Horizontal scaling
- sharding
- partitioning data across multiple machines

-----

Document model
A document represents an entity

Architecture Hierarchy

----------Cluster---------
----------Node------------
---------Database---------
--------Collection--------
-------Document-----------

------


+ Entities are describes by attributes.
+ 

when embedding data. monitor array and document size

when referencing data, montitor $lookup operations and query latency


# schema Design patterns
 which 
 - optimize data storage
 - streamline queries 
 - Improve application performance






